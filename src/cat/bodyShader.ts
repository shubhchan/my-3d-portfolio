import * as T from "three";
import type { stride } from "./stride";
import type { Pose } from "./rig";

// Coordinates match the quadratic contours in expression.ts. Distances are
// measured in illustration units and smoothed over one screen pixel.
const portrait = `
varying vec2 catUV;
uniform vec4 catEyes;
uniform vec3 catMouth;
float coverage(float distanceToEdge,float aa){
  return 1.-smoothstep(-aa,aa,distanceToEdge);
}
vec3 drawPortrait(vec3 fur){
  vec2 p=catUV;
  float aa=max(.6,.55*fwidth(p.y));
  const vec3 ink=vec3(.008,.005,.006);
  if(p.x<268. || p.x>472. || p.y<255. || p.y>401.)return fur;
  if(p.y<327.){
    bool left=p.x<370.;
    float lid=left?catEyes.z:catEyes.w;
    vec2 eye=p-vec2(left?317.:423.,295.);
    float halfWidth=30.+6.*lid;
    float u=eye.x/halfWidth;
    float curve=.5*(1.-u*u);
    float upper=14.-71.*lid;
    float lower=14.+30.*lid;
    float top=2.+upper*curve;
    float bottom=2.+lower*curve;
    float d=max(abs(eye.x)-halfWidth,max(
      (top-eye.y)/length(vec2(1.,upper*u/halfWidth)),
      (eye.y-bottom)/length(vec2(1.,lower*u/halfWidth))));
    vec2 center=vec2(catEyes.x,mix(9.,catEyes.y,lid));
    float pupil=(length((eye-center)/vec2(catMouth.z,22.))-1.)*20.;
    vec3 fill=mix(vec3(1.),ink,coverage(pupil,aa));
    return mix(mix(fur,ink,coverage(d-2.,aa)),fill,coverage(d+2.,aa));
  }
  float depth=catMouth.x;
  float halfWidth=23.*catMouth.y;
  float x=abs(p.x-368.);
  float t=(1.6-sqrt(max(.16,2.56-2.4*min(1.,x/halfWidth))))/1.2;
  float s=1.-t;
  float corner=(338.+5.*depth)*t*t;
  float top=343.*s*s+712.*s*t+corner;
  float jaw=343.+42.*depth;
  float bottom=jaw*s*s+2.*(356.+29.*depth)*s*t+corner;
  float d=max(x-halfWidth,max(top-p.y,p.y-bottom));
  float tongueX=x/max(.001,.9*halfWidth*depth);
  float tongue=jaw-depth*(18.-8.*tongueX*tongueX);
  vec3 fill=mix(vec3(.51,.089,.107),vec3(1.,.402,.366),coverage(tongue-p.y,aa));
  return mix(mix(fur,ink,coverage(d-2.,aa)),fill,coverage(d+2.,aa));
}
`;

export function bodyShader(gold: T.MeshStandardMaterial) {
  const material = gold.clone();
  const eyes = new T.Vector4(0, 0, 1, 1),
    mouth = new T.Vector3(0, 1, 19);
  const left = new T.Vector3(),
    right = new T.Vector3();
  material.customProgramCacheKey = () => "cat-portrait-1";
  material.onBeforeCompile = (shader) => {
    Object.assign(shader.uniforms, {
      catEyes: { value: eyes },
      catMouth: { value: mouth },
      leftFoot: { value: left },
      rightFoot: { value: right },
    });
    shader.vertexShader =
      `uniform vec3 leftFoot,rightFoot;
      varying vec2 catUV;
      ` +
      shader.vertexShader
        .replace(
          "#include <beginnormal_vertex>",
          `
      #include <beginnormal_vertex>
      catUV=vec2(uv.x,1.-uv.y)*746.;
      vec3 foot=position.x<0.?leftFoot:rightFoot;
      float leg=clamp((-position.y-.6)/.295,0.,1.);
      float gradient=-6.*leg*(1.-leg)/.295;
      objectNormal.y-=gradient*dot(objectNormal,foot)/(1.+gradient*foot.y);
      `,
        )
        .replace(
          "#include <begin_vertex>",
          `
      #include <begin_vertex>
      transformed+=foot*leg*leg*(3.-2.*leg);
      `,
        );
    shader.fragmentShader =
      portrait +
      shader.fragmentShader.replace(
        "#include <color_fragment>",
        `
      #include <color_fragment>
      diffuseColor.rgb=drawPortrait(diffuseColor.rgb);
      `,
      );
  };
  function paint(
    x: number,
    y: number,
    face: Pick<
      Pose,
      "leftEye" | "rightEye" | "mouth" | "mouthWidth" | "pupilRadius"
    >,
  ) {
    eyes.set(x, y, face.leftEye, face.rightEye);
    mouth.set(face.mouth, face.mouthWidth, face.pupilRadius);
  }
  function moveFeet(gait: ReturnType<typeof stride>, amount: number) {
    left.copy(gait.left).multiplyScalar(amount);
    right.copy(gait.right).multiplyScalar(amount);
  }
  return { material, paint, moveFeet };
}
