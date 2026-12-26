import {
  CanvasTexture,
  Mesh,
  PlaneGeometry,
  ShaderMaterial,
  Vector3,
} from 'three'

// A single-channel legend atlas for the instanced keys. Each cell includes
// enough empty space to avoid picking up adjacent letters at an oblique angle.
function legends() {
  const canvas = document.createElement('canvas')
  canvas.width = 1024
  canvas.height = 512
  const ctx = canvas.getContext('2d')!
  const codes = [
    'ESC 1 2 3 4 5 6 7 8 9 0 − ←',
    'TAB Q W E R T Y U I O P [ ]',
    '◆ A S D F G H J K L : ; ↵',
    '⇧ Z X C V B N M , . / ↑ ⇧',
    'FN ⌥ ⌘ _ ⌘ ← →',
  ]
    .join(' ')
    .split(' ')
  ctx.textAlign = 'center'
  ctx.textBaseline = 'middle'
  codes.forEach((key, i) => {
    if (key === '_') return
    ctx.font = '600 ' + (key.length > 1 ? 16 : 26) + 'px sans-serif'
    ctx.fillText(key, 32 + (i % 16) * 64, 32 + Math.floor(i / 16) * 64)
  })
  const atlas = new CanvasTexture(canvas)
  atlas.anisotropy = 8
  return atlas
}

// Broad studio lights, view-dependent softbox highlights and a procedural
// surface finish. Surface codes are constant across each piece of geometry.
export function studio(keys = false) {
  return new ShaderMaterial({
    defines: keys ? { KEYS: 1 } : {},
    uniforms: keys ? { legends: { value: legends() } } : {},
    vertexShader: `
    attribute vec3 albedo;
    attribute float surface;
    varying vec3 tint, n, local, pos;
    varying float kind;
    #ifdef KEYS
      varying vec2 labelUV;
    #endif
    void main(){
      local=position;
      vec4 p=vec4(position,1.);
      vec3 norm=normal;
      tint=albedo;
      kind=surface;
      #ifdef KEYS
        tint*=instanceColor;
        p=instanceMatrix*p;
        norm.x/=instanceMatrix[0][0];
        float id=float(gl_InstanceID);
        vec2 cell=vec2(mod(id,16.),floor(id/16.));
        labelUV=(cell+vec2(.5)+position.xz/vec2(.27,.245))/vec2(16.,8.);
        labelUV.y=1.-labelUV.y;
      #endif
      pos=(modelMatrix*p).xyz;
      n=normalize(normalMatrix*norm);
      gl_Position=projectionMatrix*modelViewMatrix*p;
    }`,
    fragmentShader: `
    varying vec3 tint, n, local, pos;
    varying float kind;
    #ifdef KEYS
      varying vec2 labelUV;
      uniform sampler2D legends;
    #endif
    float randomValue(vec2 p){
      vec3 q=fract(vec3(p.xyx)*vec3(.1031,.1030,.0973));
      q+=dot(q,q.yzx+33.33);
      return fract((q.x+q.y)*q.z);
    }
    float strip(float x,float spread){return exp(-x*x/spread);}
    void main(){
      vec3 N=normalize(n);
      vec3 V=vec3(0.,0.,1.);
      vec3 R=reflect(-V,N);
      vec3 d=normalize(vec3(-.55,.84,.43));
      float fres=pow(1.-max(N.z,0.),4.);
      // Suppress subpixel shimmer on rotating metal and plastic.
      vec2 texel=vec2(local.x+local.z*.75,local.y+local.z)*135.;
      float footprint=length(fwidth(texel));
      float grain=(randomValue(floor(texel))-.5)/(1.+footprint);
      float lines=randomValue(floor(vec2((local.x+local.z)*12.,(local.y+local.z*.02)*550.)))-.5;
      float metal=step(.5,kind);
      vec3 paint=tint;
      float ao=1.;
      #ifdef KEYS
        float mask=texture2D(legends,labelUV).a*smoothstep(.069,.081,local.y);
        paint=mix(paint,paint.r>.4?vec3(.028,.037,.062):vec3(.99),mask);
        ao=(.17+.83*smoothstep(-.035,.095,local.y))*(.69+.31*smoothstep(-.12,.06,local.z));
      #else
        // Occlusion around the stand, keyboard wells and recessed platter rims.
        if(local.y < -2.04) ao*=1.-.68*exp(-3.*length(vec2(max(0.,abs(local.x)-.36),local.z+.81)));
        if(kind>1.5 && kind<2.5){
          float h=fract((local.y+.29)/.58);
          ao*=.48+.52*smoothstep(0.,.21,min(h,1.-h));
          if(local.y>1.43) lines=sin(length(local.xz)*530.)*.48;
        }
      #endif
      vec3 sky=mix(vec3(.22,.19,.27),vec3(.48,.61,.78),N.y*.5+.5);
      vec3 light=sky+vec3(.94,.8,.68)*max(dot(N,d),0.);
      vec3 diffuse=paint*light*ao;
      #ifdef KEYS
        diffuse*=.78;
      #else
        // Cast shade from the underside of the display onto its support.
        if(local.z<-.45 && abs(local.x)<.56 && local.y < -1.15){
          diffuse*=.4+.6*smoothstep(1.18,1.94,-local.y);
        }
      #endif
      float stripLight=strip(R.x+.68,.023)+.72*strip(R.x-.45,.004)+.56*strip(R.x-.77,.032);
      float softbox=pow(max(dot(R,normalize(vec3(-.4,.75,.6))),0.),16.);
      vec3 spec=vec3(1.,.91,.8)*softbox+vec3(.74,.86,1.)*stripLight*.6;
      spec+=vec3(.68,.8,.99)*fres*.86+vec3(1.,.7,.41)*strip(R.y+.81,.01)*.34;
      vec3 c=diffuse+spec*mix(.055,.51,metal)*ao;
      c=c/(1.+max(vec3(0.),c-.65)*.84);
      c*=1.+grain*.082+lines*.105*metal/(1.+footprint);
      if(kind>2.5)c=tint*1.45;
      gl_FragColor=vec4(c,1.);
      #include <colorspace_fragment>
    }`,
  })
}

// One translucent floor pass. Shadows follow the device positions and
// compress under the desk instead of using real-time shadow maps.
export function floorShadow() {
  const uniforms = {
    stand: { value: new Vector3() },
    drive: { value: new Vector3() },
    handset: { value: new Vector3() },
  }
  const mat = new ShaderMaterial({
    transparent: true,
    depthWrite: false,
    uniforms,
    vertexShader: `
    varying vec2 point;
    void main(){
      point=position.xy;
      gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);
    }`,
    fragmentShader: `
    varying vec2 point;
    uniform vec3 stand,drive,handset;
    float contact(vec2 p,vec2 size,float blur){
      vec2 d=max(abs(p)-size,vec2(0.));
      return exp(-dot(d,d)/blur);
    }
    void main(){
      vec2 p=vec2(point.x,-point.y);
      vec2 desk=(p-stand.xy)/max(.001,stand.z);
      vec2 db=(p-drive.xy)/max(.001,drive.z);
      float a=stand.z*(.34*contact(desk,vec2(1.1,.54),.09)
             +.38*contact(desk-vec2(-.13,2.09),vec2(2.19,.74),.067)
             +.27*contact(desk-vec2(.22,.54),vec2(1.86,.85),1.18));
      a+=min(1.,drive.z)*(.41*contact(db,vec2(0.),.74)+.33*contact(db,vec2(.38),.245));
      a+=handset.z*(.36*contact(p-handset.xy,vec2(.84,.09),.18)+.22*contact(p-handset.xy,vec2(.9,.05),.74));
      a*=1.-smoothstep(3.7,5.25,length(point));
      gl_FragColor=vec4(.105,.145,.24,min(.7,a));
    }`,
  })
  const plane = new Mesh(new PlaneGeometry(12, 12), mat)
  plane.rotation.x = -Math.PI / 2
  plane.position.y = -2.335
  plane.renderOrder = -1
  return plane
}
