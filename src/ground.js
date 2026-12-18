// Paths follow the same periodic street coordinates as the C++ city. The
// village on the title screen keeps its original river and wooden bridge.
export function cityShaders(info) {
  const uniforms = 'uniform bool town;\nuniform vec2 hero;\n'
  const vs = info.vs
    .replace('out vec4 color;', uniforms + 'flat out vec4 color;')
    .replace(
      'float river=',
      'if(town)return -.014+.015*sin(p.x*2.)*sin(p.y*2.1); float river=',
    )
  const fs = info.fs
    .replace('in vec4 color;', uniforms + 'flat in vec4 color;')
    .replaceAll('color.a', 'material')
    .replace(
      'vec3 n=normalize(N)',
      `
  float material=mod(color.a,16.);
  // A soft dithered window through foreground roofs always reveals the player.
  if(town && color.a>=16. && color.a<32. && P.z>hero.y+.58 && P.y>.27){
    vec2 d=vec2(P.x-hero.x,(P.z-hero.y)*.618-(P.y-1.12)*.786);
    float cut=1.-smoothstep(1.12,2.35,length(d));
    if(fract(dot(floor(gl_FragCoord.xy),vec2(.499,.243)))<cut*.94)discard;
  }
  vec3 n=normalize(N)`,
    )
    .replace(
      'if(z>33. && z<57.)',
      `
  if(town){
    vec2 p=mod(P.xz+60.,120.)-60.;
    vec2 streets=abs(mod(p+5.,10.)-5.);
    float snow=sin(x*1.6-z)*sin(z*3.1+x*2.)+.34*cos(x*21.+3.*z)*sin(z*11.);
    float road=min(streets.x,streets.y)+snow*.09;
    float path=smoothstep(.91,1.93,road);
    rgb*=mix(vec3(1.006,.914,.848),vec3(.938,.971,1.),path)+.012*snow;
    float pool=length((p-vec2(25.,-25.))*vec2(1.,1.12));
    float creek=abs(p.y-30.-1.16*sin(p.x*.31415926));
    float ice=min(pool-9.8,creek-2.15);
    if(ice<.28){
      vec3 glaze=mix(vec3(.19,.77,.938),vec3(.69,.94,1.),smoothstep(-4.,0.,ice));
      glaze+=vec3(.043*sin(z*6.1+x*4.+sin(x*6.)))+.12*smoothstep(.97,1.,cos(z*2.8+1.8*x+sin(z*3.)));
      rgb=mix(glaze*(.76+.24*a),rgb,smoothstep(-.14,.28,ice+.12*snow));
    }
    float r=length(p);
    if(r<4.15){
      vec3 tile=mix(vec3(.27,.83,.86),vec3(.65,1.,.92),.54+.22*cos(r*4.-seconds*2.8));
      float design=abs(cos(atan(p.x,p.y)*6.));
      tile+=.08*smoothstep(.98,1.,design)*smoothstep(.3,2.,r);
      tile+=.18*smoothstep(3.39,4.13,r);
      rgb=tile*(.79+.21*a);
    }
  }else{
  if(z>33. && z<57.)`,
    )
    .replace('} else if (material==7.)', '} } else if (material==7.)')
  return { vs, fs }
}
