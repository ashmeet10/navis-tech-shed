const school = { text: 'Gumleaf School', reason: 'The sign tells people which school we go to.' };
const friend = { text: '“No photo, please”', image: 'navi.svg', reason: 'My friend said no to being in the picture. Leave them out, even in a class group.' };
const street = { text: '7 Acorn Lane', reason: 'The letterbox shows a home address.' };
const award = { text: 'Winner: Ali Reed', reason: 'The certificate gives away a full name.' };
const schedule = { text: 'Gate 2 at 3 pm', reason: 'Now someone knows where and when to find us.' };
const decoration = { text: 'Star sticker' };
const paint = { text: 'Blue paint' };
const flower = { text: 'Daisy' };

const permission = {
  prompt: 'Who can help check the photo before sharing?',
  clue: 'Which adult knows the people in the photo and our class rules?',
  choices: [
    ['A parent, carer or teacher', 'Ask everyone in the picture too. If someone says no, leave them out.', true],
    ['Anyone in a public game', 'Someone in a game might not know our class rules or the people in the picture.'],
    ['No one, if I like the picture', 'The other people in a photo get a say too.']
  ]
};
const audience = {
  prompt: 'The class wants to see your invention. Who would you show the photo to?',
  clue: 'Who actually needs this picture? Anyone who sees it could save a copy.',
  choices: [
    ['Everyone, then delete it', 'Deleting your post cannot remove copies other people made.'],
    ['Just the class, after checking with an adult and everyone in the photo', 'You kept the photo in the class group. A classmate could still save a copy.', true],
    ['Anyone with the link', 'Someone could pass the link on to people outside the group.']
  ]
};

const copies = {
  prompt: 'Someone saved a copy before you took a photo down. What next?',
  clue: 'Your delete button works on your post. Can it reach someone else’s tablet?',
  choices: [
    ['Delete the original a second time', 'Deleting the original can’t remove a separate copy.'],
    ['Repost it to ask who saved it', 'Posting again would give more people a chance to save it.'],
    ['Ask an adult I trust to help get the copy removed', 'The copy might still be on someone else’s tablet. An adult can help you ask them to delete it.', true]
  ]
};
function photo(name, project, details, senior = false) {
  return { name, project, details, steps: senior ? [audience, copies] : [permission] };
}

const pause = {
  prompt: 'What will you do with this message?',
  clue: 'You don’t have to answer. Who could help you check it without opening anything?',
  choices: [
    ['Reply to ask if it’s real', 'The sender might simply say yes. You don’t need to reply.'],
    ['Send it to a friend to try', 'Your friend could fall for it too.'],
    ['Show an adult I trust without replying or tapping any links', 'An adult can help you report the message.', true]
  ]
};
const verify = {
  prompt: 'How could you and an adult check who sent it?',
  clue: 'How would you reach the club or school if you didn’t have this message?',
  choices: [
    ['Ask the real organiser in person', 'You checked separately. A familiar name or logo can be copied.', true],
    ['Use the contact details in the message', 'Those details might lead straight back to the same sender.'],
    ['Trust the familiar picture', 'A copied picture doesn’t prove who sent a message.']
  ]
};
function message(name, sender, lines, senior = false) {
  return { name, sender, details: lines.map(([text, reason]) => ({ text, reason })), steps: senior ? [pause, verify] : [pause] };
}

const report = {
  prompt: 'The messages keep coming. What now?',
  clue: 'Who can help you use the report or block tools? You don’t have to fix this alone.',
  choices: [
    ['Keep it secret', 'That leaves you both dealing with it alone. Getting help is not dobbing.'],
    ['Ask an adult to help report the messages and block the sender', 'Reporting lets the app know what happened. Blocking can stop the sender contacting you.', true],
    ['Start an argument in the group', 'A public argument can bring more people into the hurtful chat.']
  ]
};
const evidence = {
  prompt: 'Your teacher wants to understand what happened. What can you do?',
  clue: 'Keep the hurtful words out of the group. Who needs to see them to help?',
  choices: [
    ['Show the teacher the text privately', 'Your teacher can help keep a record without showing the whole class.', true],
    ['Repost the comments so everyone knows', 'More people would see the hurtful comments.'],
    ['Ask the group to vote on who was right', 'A public vote puts your friend in the spotlight again.']
  ]
};
function story(name, person, situation, reply, outcome, distraction, consequence, senior = false) {
  const support = {
    prompt: `What could you say to ${person}?`,
    clue: `Look for a private way to let ${person} know you’re on their side. Don’t repeat the hurtful words.`,
    choices: [
      [distraction, consequence],
      [`In private: “${reply}”`, outcome, true],
      ['In the group: “Just ignore it!”', `That might make ${person} feel brushed off in front of everyone.`]
    ]
  };
  return { name, person, situation, steps: senior ? [support, evidence, report] : [support, report] };
}

export function safetyLessons(sources) {
  function mission(name, image, intro, guidance, references, challenges) {
    return {
      name, image, intro, guidance: `https://www.esafety.gov.au/kids/${guidance}`,
      challenges, subject: 'Digital Technologies', next: 'case',
      curriculum: references.map(([focus, evidence], band) => ({
        code: `Year ${band ? 6 : 4} achievement standard`, link: sources[band], focus, evidence
      }))
    };
  }
  return {
    privacy: mission('Privacy Detective', 'privacy.svg', 'Cover private clues in a pretend photo. Keep the invention in view.',
      'I-want-help-with/personal-information-online', [
        ['Children look for personal details in photos.', 'The student covered a school name and explained what it could reveal.'],
        ['Children explore how a photo can become part of their digital footprint.', 'The student explained how a saved copy could remain after they deleted a post.']
      ], [
        [
          photo('Rover snap', 'rover', [school, decoration, friend, paint]),
          photo('Garden show', 'shade', [flower, street, paint, award]),
          photo('Prize day', 'rover', [award, friend, decoration, flower])
        ],
        [
          photo('Club album', 'rover', [school, schedule, friend, flower], true),
          photo('Open day', 'shade', [decoration, award, street, school], true),
          photo('Team photo', 'shade', [friend, street, paint, schedule], true)
        ]
      ]),
    scam: mission('Scam Spotter', 'scam.svg', 'Tap the warning signs in a pretend message. Then decide what to do.',
      'i-want-help-with/how-do-i-know-if-something-fake', [
        ['Children practise keeping personal details private.', 'The student spotted an unexpected request and chose to show an adult instead of replying.'],
        ['Children check who is asking for information online.', 'The student noticed the sender was rushing them and chose to check in person.']
      ], [
        [
          message('Prize surprise', 'Mystery player', [
            ['Hi there!'], ['You’ve won free gems in a contest you never entered!', 'A surprise prize can be bait. Did you enter a contest?'], ['Have a nice day.']
          ]),
          message('Parcel puzzle', 'Unknown sender', [
            ['Tell me your home address for a surprise.', 'An unknown sender is asking where you live. Keep your address private.'], ['It’s a blue box.'], ['Thanks!']
          ]),
          message('Secret badge', 'New player', [
            ['Hello, builder.'], ['I like the green rover.'], ['Keep this game a secret from your family.', 'Someone trying to keep trusted adults away is a warning sign.']
          ])
        ],
        [
          message('Game giveaway', 'Game club logo', [
            ['Hello, team!'], ['Free coins for everyone!', 'Unexpected free coins could be bait.'], ['Only seconds left to claim!', 'A rush can stop you checking who sent this.'], ['From the club.']
          ], true),
          message('Club mystery', 'A familiar nickname', [
            ['Send me your login code.', 'Keep your login code private, even if you recognise the name.'], ['The robot is orange.'], ['Thanks for helping.'], ['Don’t check with the teacher.', 'Why would they want to stop you asking your teacher?']
          ], true),
          message('Festival invite', 'Festival team', [
            ['Art day is coming.'], ['Tell us your home address.', 'Think about whether an art event needs your home address.'], ['Send it now or you lose your place!', 'Pressure to act immediately makes checking harder.'], ['See you soon.']
          ], true)
        ]
      ]),
    kindness: mission('Kindness Hero', 'kindness.svg', 'A friend is having a rough time in the group chat. How could you help?',
      'I-want-help-with/someone-is-being-mean-to-me-online', [
        ['Children practise looking out for each other online.', 'The student chose a kind reply in private and asked an adult for help.'],
        ['Children decide who needs to see a message when working together online.', 'The student showed a teacher what happened without sharing it with the whole group.']
      ], [
        [
          story('Team trouble', 'Mia', 'They keep leaving me out of the rover team chat.', 'Want to build with me? I’m here.', 'Mia: “Thanks! I’d love a teammate.”', 'Tell the group to leave someone else out', 'That would leave another person feeling left out.'),
          story('Art club', 'Jay', 'People keep making jokes about my drawing.', 'I liked your colours. That wasn’t fair.', 'Jay: “I feel better knowing you noticed.”', 'Repeat the joke to explain it', 'Repeating it can make it hurt all over again.'),
          story('Game night', 'Tess', 'Some players keep calling me names when I miss.', 'Everyone misses sometimes. Let’s take a break together.', 'Tess: “A break sounds good.”', 'Call them names back', 'That adds more hurtful words to the game.')
        ],
        [
          story('Project chat', 'Ash', 'Someone keeps posting rude comments on my project. Others are joining in.', 'That’s not OK. I’ll come with you to tell our teacher.', 'Ash: “I was worried about going alone.”', 'Quote the comments in a new post', 'More people would see the comments.', true),
          story('Class rumour', 'Sam', 'Someone made up a story about me. Now it’s all over our class chat.', 'I won’t pass it on. Let’s get help together.', 'Sam: “Thanks for not spreading it.”', 'Forward the story to check if it’s true', 'That would spread the rumour further.', true),
          story('Group pressure', 'Kim', 'My team keeps saying I ruined the design and wants me to leave.', 'I saw what happened. Do you want to talk?', 'Kim: “Yes, thanks for checking on me.”', 'Start a poll about who should leave', 'A vote could make Kim feel even more left out.', true)
        ]
      ])
  };
}
