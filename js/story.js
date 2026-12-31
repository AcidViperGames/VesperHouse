/* =====================================================================
   VESPER HOUSE - script.

   S P O I L E R S   B E L O W .   If you intend to play, stop here.





   ===================================================================== */
'use strict';
const WHO={
 voice:{n:'A Voice',c:'#d8a0a0',p:62,d:.17,v:.75,sp:.1,sr:.72},me:{n:'',c:'#b9c4d8'},
 host:{n:'The Host',c:'#c9b48a',p:98,sp:.7,n2:0},crane:{n:'Professor Crane',c:'#c8c2a6',p:120,sp:1.1,k:1},marsh:{n:'Mrs. Marsh',c:'#c7a9c4',p:196,f:1,sp:.8},
 fenn:{n:'Isolde Fenn',c:'#e3b2b8',p:262,f:1,sp:1.25},pell:{n:'Dr. Pell',c:'#a9c3bd',p:108,sp:.85,k:1},locke:{n:'Vivian Locke',c:'#d5b98e',p:225,f:1,sp:1},hale:{n:'Father Hale',c:'#b7b4c9',p:88,sp:.5},
 wren:{n:'A Child',c:'#e9e2c4',p:390,f:1,sp:1.8,d:.11}};
const STORY={
 title:'VESPER HOUSE',
 intro:['You remember rain. You remember a gate, and a lamp, and a long drive under black trees.','You remember an invitation, though not what it said, nor who had signed it.','You do not remember knocking.'],
 arrive:[['voice','There you are. Come in out of the weather, Guest. We had almost given you up.'],['voice','You will forgive the Host for not greeting you. He has been… detained. For some time.'],['voice','Seven rooms he has locked with seven little puzzles. He was so very fond of them. Open them all by midnight, and you may leave.'],['me','The clock says five. The rain on the windows makes no sound at all.'],['voice','And do look about you. People will leave their things lying around.']],
 portrait:[
  ['The master of the house. Somebody has taken a palette knife to his face.','He wears a ring. A red stone, on the first finger.'],
  ['The Host, ruined. The scratches look a little shallower than I remembered.'],
  ['Have the scratches moved? I can make out the line of a jaw.'],
  ['There is a mouth now. He looks like a man about to apologise.'],
  ['The paint is healing. That is the only word for it.'],
  ['One more hour and I shall have his eyes. I find I do not want them.'],
  ['I know this face. I cannot say from where. The red stone in his ring catches the light — or is it catching mine?'],
  ['Of course. Of course it is.']],
 veils:['Under the cloth, a man. His fingers are stained with ink.','Under the cloth, a woman in mourning. There is wine on her cuff.','Under the cloth, a girl with her mouth open. She is in the middle of a note.','Under the cloth, a man with a stethoscope about his neck. It is ticking.','Under the cloth, a woman. She is smiling. She must have thought she had won.','Under the cloth, a priest. His hands are not folded. They are held up, as if to stop somebody.'],
 locks:{music:'Locked. Behind it, someone is patiently turning pages.',hall:'The upper door will not open. Something on the other side is leaning on it.',cellar:'Cold iron. The keyhole breathes out.',observatory:'Locked. A line of light beneath the door, and in it, the shadow of two small feet.'},
 opened:{1:'Somewhere near, a lock turns over in its sleep. The music room, I think: the door on the left, under the gallery.',3:'Above the stairs a door has come open.',5:'At the end of the upper hall, a key is turning. From the inside.',6:'Down in the foyer, on the right beneath the gallery, iron grates on iron.'},
 vign:{
  library:{a:[['crane',-1,1],['host',1,0]],l:[['crane','You have a fine library, sir. I notice that none of it is about you.'],['host','I would like to buy an hour from you, Professor. One only. You would hardly miss it.'],['crane','An hour! I have squandered years. Take it, and welcome. What will you give me?'],['host','What does an historian want?'],['crane','To have the last word.'],['host','…Then it’s done. I am sorry. You have just said it.'],['voice','A cruel host, wouldn’t you say? One simply can’t trust a man who smiles with his hands behind his back.']],
   t:'PROFESSOR CRANE, historian. Sold an hour. Was given the last word.'},
  dining:{a:[['marsh',-1,1],['host',1,0]],l:[['marsh','Seven places, and you have told us six names. Who is the last chair for?'],['host','For someone who has not yet agreed to sit in it.'],['marsh','I buried a husband who talked that way. What was it you wished to buy?'],['host','An hour, Mrs. Marsh. In return, you shall never dine alone again.'],['marsh','How sad you look. One would think that you were the one paying.'],['voice','She drank first. They all drank. He did not touch his glass, Guest. Remember that when the time comes.']],
   t:'MRS. MARSH, widow. Sold an hour. Will never dine alone.'},
  music:{a:[['fenn',-1,1],['host',1,0]],l:[['fenn','They say my voice will be gone by spring. You can really keep it for me? For ever?'],['host','It will never fade. I can promise you that much, and it is the truth.'],['fenn','Then why won’t you look at me?'],['host','Because there is somebody upstairs who used to ask me to sing her to sleep. And I was always busy.'],['fenn','Upstairs? You never said that you had a—'],['voice','Hush now. That’s quite enough music.']],
   t:'ISOLDE FENN, singer. Sold an hour. Her voice will never fade. Someone upstairs used to ask for a song.'},
  nursery:{a:[['pell',-1,1],['host',1,0]],l:[['pell','I have told you, and I’ll tell you again. She will not see the morning. There is no more time to give her.'],['host','But if there were? If it could be got from… elsewhere?'],['pell','Then I’d hand you some of my own and be glad to. God help me, she’s nine years old.'],['host','Say that again, Doctor. Say it as though you mean it.'],['pell','I’d give an hour of my life for that child— What is that? Who is that, standing behind you?'],['me','I looked. In the memory, or the dream, or whatever this is — I looked behind me.'],['voice','A slip of the tongue, Guest. Behind him, you mean. You were never here.']],
   t:'DR. PELL, physician. Gave an hour, and gave it freely, for a child of nine.'},
  bedroom:{a:[['locke',-1,1],['host',1,0]],l:[['locke','I read the contract, darling. I’m the only one who did. Six hours from six guests.'],['host','You should not have come in here.'],['locke','But your friend’s arithmetic is off. The girl needs seven. So whose is the seventh?'],['host','There will be another guest.'],['locke','No, there won’t. You sent six invitations. I counted those, too. It’s you, isn’t it? The last hour has to be yours.'],['locke','And you haven’t told it yet that you’re too frightened.'],['voice','She was a card-sharp and a liar. I shouldn’t dwell on it.']],
   t:'VIVIAN LOCKE, gambler. She read the contract. Six invitations. Seven hours. “The last hour has to be yours.”'},
  observatory:{a:[['hale',-1,1],['wren',1,.2]],l:[['hale','I came up here to pray for him. I found her instead, counting the stars.'],['wren','They’ve stopped, Father. It’s been eleven o’clock for ever so long.'],['hale','He took six lives to buy you a night, child. And when it came to his own, he shut his eyes and he forgot. He made himself forget.'],['wren','He’s not wicked. He just can’t find his way to the end. He comes in at the front door every evening, and he doesn’t know me.'],['wren','I leave his name about the house for him, in little pieces. He never looks.'],['voice','That is ENOUGH.'],['voice','…Come down to me, Guest. The last room is below the stairs. Let us finish our game.']],
   t:'FATHER HALE, priest. He refused, and it was taken from him. A child: “I leave his name about the house for him, in little pieces.”'}},
 names:{library:'The Library',dining:'The Dining Room',music:'The Music Room',nursery:'The Nursery',bedroom:'The Bedchamber',observatory:'The Observatory',cellar:'Below',foyer:'The Foyer',hall:'The Upper Hall'},
 pieceFirst:'A piece of a watch, silver, no bigger than a coin. A single letter is engraved upon it:',
 pieces:['Another piece. This one says:','It is warm, as though it had just left a pocket. It says:','A piece of the same watch:','Someone placed this at the height of a child’s hand. It says:','It clicks once when I close my fist on it:'],
 pieceLast:'The seventh piece. They pull at one another in my palm like filings to a magnet. Seven letters. It is a name.',
 final:[['voice','Well played. Better than last night. Much better than the night before.'],['voice','Here is the guest book. Six names are in it, and one empty line. That is all that remains between you and the door.'],['voice','You could sign. But whose name would you put? You do not have one, Guest. You gave it to me to look after.'],['voice','Burn the book, then, and forget him: that dreadful Host. Or simply walk away. I shall hold the door.']],
 finalAgain:[['voice','Back again? The book is where you left it.']],
 wrong:['That is not a name I recognise. And I never forget a debtor.','No. Try the pieces, Guest. If you troubled to look for them.','You are only guessing. She will be so disappointed.'],
 burn:['The book burns with a smell of roses. The names go one by one, and with each there is a small sound, like a cup set down.','“There,” says the voice. “All gone. Don’t you feel lighter?”','You do. You feel as light as a coat on an empty hook.','You remember rain. You remember a gate, and a lamp, and a long drive under black trees.','You do not remember knocking.'],
 leave:['The front door is open. It was, you think, never really locked.','You go down the steps, and along the drive, under the black trees. Behind you someone small is calling from an upper window. You do not know the name she calls.','There is a gate. There is a lamp. There is a house, with one window lit, and it is raining, and you are so very tired.','“There you are,” says the voice. “Come in out of the weather.”'],
 trueA:[['me','Ambrose Vesper.'],['me','I am not the guest. I never was. I am the Host.'],['voice','…Put down the pen.'],['me','Six of them. Crane, and Marsh. Isolde. Pell, who would have given it gladly. Locke, who knew. Hale, who tried to stop me. I did that. No one else in this house did that.'],['voice','Put down the pen, and you can have her for ever. Eleven o’clock, for ever. Is that not what you asked me for?'],['me','She asked me to stop the stars for a night. She did not ask for this. The seventh hour is mine, and I am late in paying it.']],
 trueB:[['wren','You found all the pieces.'],['host','I’m sorry that it took so long, Wren.'],['wren','It’s all right. It was only the one night.'],['wren','Will you sing it now? You always said later.'],['host','It’s later.']],
 epilogue:['The clock in the foyer strikes twelve. It has not done so since the ninth of November, 1927.','One after another six cloths slip to the floor. There is nobody beneath them. Somewhere a singer finishes her note.','In the morning a boy from the village finds the gate open and the house empty, every window unlatched, and the whole place loud with small brown birds.','On the last line of the guest book the ink is still wet.'],
 taunts:['Take your time. I have.','You played that one quicker last night.','He used to hum when he was thinking. You’re humming, Guest.','Do you hear her? No. No, of course you don’t.','You have such familiar hands.','They were lovely people. Quite delicious company.','It is always raining when you arrive.','I should look in the corners, were I you. But then, were I you, I shouldn’t want to know.'],
 solve:['Oh, very well. Allow me. It’s only cheating if somebody is watching.','Let me do it. You always let me, in the end.','There. Between friends, no charge. Well. A small one.']
};
