// Dialogue at the original locations. The resident remembers the new day,
// the player remembers both. Records and unrelated conversations are unchanged.
const lines={
 'Luo Mei':[
  'Qin says coriander tastes like soap. She’s said it every day for eighteen years. I suppose I could try believing her.',
  'The lock works fine. She won’t come in, though. Would you take this bowl out to her?',
  'I told the dispatcher to stop running that clip. I don’t think I can bear to see it again.'
 ],
 'Ye':['That girl left her blue helmet on the counter. It’s been a long time since they ate together.','The hatch is closing early these days. I still see her outside sometimes.'],
 'Lin':['You should see the supper ledger now. Two signatures, every time.','I’ve been told to hand the tin to Mei myself.'],
 'Jie':['I’m doing repair notices now. I checked the back of every one.','We did a correction for 502. No one else came down.'],
 'Coach Ji':['We used to reserve a seat on the bench for her dad. Look at the new team photo. We still do.','Ying was looking for the donor list again. She needs the other signatures.'],
 'Sun Ying':['I asked everyone to squeeze in, then I told them to leave the middle empty. That’s where he sat.','I’m safe on the fifth floor. I don’t know if that’s enough.','I drew the little house for him. My hands shook more than his did.'],
 'Nan':['When Bao came through the gate, he wouldn’t stop counting to six. We almost missed the boat.','For a moment I thought I’d lost him. We can appeal the rest.','I sent the boat back. The clerk had already locked the building.'],
 'Bao':['The clerk looked at the six of us and asked if anyone else was missing. No one had asked that before.','I can prove my hours. How do I prove theirs?'],
 'Wen':['The whole morning crew came for breakfast. I had to borrow eggs.'],
 'Yun':['We always left before the credits. She thought it was vain to stay. I think she would have stayed tonight.','The hall is empty. I can’t quite bring myself to switch off the aisle lamps.','Seat seventeen. I bought it for her even though I knew.'],
 'Ming':['I kept the handwritten credit. It’s part of the reel now.','Both cans came back with the seals intact.'],
 'Reed':['Yun stayed to the end. I had to make her tea twice.'],
 'Xu':['Hu still turns up every morning with a brush. He made me promise to call him the moment that arrow starts to fade.','Hu asked me for a copy of the log for Bo. They sent it straight to the precinct.','He painted these letters forty years ago. Now I’m trying to copy them.'],
 'Bo':['My father ate both buns. I told him one was mine. He said I should have come home earlier.','There’s my name, in somebody else’s writing. Please tell me they kept the original.','I’m going to sit with him for a while. It’s my turn.'],
 'Tan':['The spare is back in the yard. I’ve asked the marshal for the original release form.'],
 'Old Ma':['The examiner came back with a ruler. He didn’t ask for the name of the person upstairs.','Everyone asks me which window it was. I tell them to leave.','Someone’s coming back at low tide. I’ll keep the north lamp on.'],
 'Yang':['They accepted the cropped frame. I filed it under the height of the water.','I wish we’d had a minute more with that print before they sent it out.'],
 'Fei':['She’s outside with her brother. They’re counting the steps down to the water.','They took the photograph off the wall this morning.']
}
export function whatRemains(who,ending){
 if(!ending||!who.role)return
 return lines[who.name]?.[['saved','partial','unchanged'].indexOf(ending)]
}

