// Registered by the model builders. Benches and machines cannot drift from
// their interaction points when the set dressing changes.
export const seats=[],vending=[],screens={}
export function seat(x,y,z,angle=0,span=1.57,height=.453){
 seats.push({x,y,z,angle,span,height,kind:'seat',verb:'Take a seat'})
}
