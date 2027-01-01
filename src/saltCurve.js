// Kerbs are surveyed in the same x/z space as the doorways. The street stays
// clear at z=6 even where a player takes a straight line through the bend.
const ease=t=>t*t*(3-2*t)
const rise=(a,x,b)=>ease(Math.min(1,Math.max(0,(x-a)/(b-a))))
function lobe(a,m,b,x){return x<m?rise(a,x,m):rise(b,x,m)}
export function middle(x){
 if(x< -17||x>51)return 6.1
 return 6.1+.693*lobe(-16,-2.3,7.67,x)-2.618*lobe(5.3,20.54,36.83,x)+.799*lobe(32.88,39.86,51,x)
}
function width(x){return 3.175-.178*lobe(-17,-2,9,x)-.229*lobe(7.61,20,34,x)}
export const kerb=(x,side)=>middle(x)+side*width(x)
export const slopeAt=(x,side=0)=>(kerb(x+.05,side)-kerb(x-.05,side))*10
const corner=(x,z)=>Math.min(Math.abs(x-20),Math.abs(x+16.85),Math.abs(x+68),Math.abs(x-62),Math.abs(x-172),Math.abs(x-280))
export function apron(x,z){
 // Ramps between the gutter and sidewalk at crossings.
 const edge=z-middle(x),away=Math.abs(edge)-width(x)
 if(away<0)return -.115
 if(away>=1.157||corner(x,z)>2.666)return 0
 return -.108*(1-rise(1.31,corner(x,z),2.666))*(1-rise(.156,away,1.157))
}
export const wells=[
 [-14.89,2.32,1.23],[22.857,-1.557,1.105],[-37.612,10.241,1.172],[13.877,9.766,1.18],
 [-32.79,2.35,1.15],[-46.7,9.99,1.3],[-21.75,10,1.18],[29.755,1.067,1.154],[41.43,10.714,1.224]
]

