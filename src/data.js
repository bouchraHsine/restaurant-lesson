// All lesson content lives here: edit this file to build another lesson.
const q = (question, options, answer) => ({ question, options, answer })
const lines = (...l) => l.map((text, i) => ({ who: i % 2 ? 'Waiter' : 'Customer', text }))

const raw = [
  { type: 'cover', lesson: 'Lesson 2', title: 'Restaurant Complaints', sub: 'A2 Advanced · Unit 4: Common Complaints', cue: 'Ask students what they know about complaining politely.' },
  { type: 'list', tag: 'Introduction', title: 'Learning objectives', intro: 'By the end of the lesson, students will be able to:', items: ['describe problems with products or services', 'make complaints politely in shops or restaurants', 'ask for help or solutions', 'use customer service vocabulary', 'role-play customer complaint situations'], cue: 'Read the goals together.' },
  { type: 'sort', layout: 'match', tag: 'Practice 1', title: 'Warm-up: neighbour complaints', intro: 'Drag each tenant sentence next to the neighbour’s reply.', groups: [
    ['Sorry, Wilson, I can’t because I work in the mornings. But don’t worry. I am going to repair the washing machine this weekend.', 'Can you use the washing machine in the morning until it is repaired?'],
    ['You too.', 'Thank you very much for listening to me. Have a great night.'],
    ['Hi Wilson. I’m Simge. I’m OK, thank you, how about you?', 'Hi, I’m Wilson. I live next door to you. I’m your neighbour. How are you?'],
    ['Oh really? Can you describe the noise that you can hear?', 'Thank you, I’m fine. I just want to speak with you about excessive noise at night. The noise is coming from your flat.'],
    ['I’m so sorry. That is from my flat. I need to repair the washing machine but I haven’t had time because I have been working so hard.', 'Every evening at around 10 o’clock, I hear the sound of a washing machine.'],
    ['Yes, of course. That is a good idea. I didn’t think of it. I am going to try to adjust the timer. Thank you for your suggestion.', 'May I suggest, can you adjust the timer of the washing machine to start in the morning?'],
  ], cue: 'Students read the finished conversation.' },
  { type: 'list', tag: 'Speaking', title: 'Discussion', items: ['What problems can people have in restaurants?', 'Have you ever received cold or bad food in a restaurant?', 'What do you usually do when there is a problem with your order?', 'Is it important for waiters to be polite? Why?', 'How should restaurants respond to customer complaints?'], cue: 'Pair work, then share with the class.' },
  { type: 'dialogue', tag: 'Video', title: 'Watch: a restaurant complaint', youtube: 'https://www.youtube.com/watch?v=xrjELw1ZKe8', search: 'Complaining at a Restaurant Speak English with Lingbird', lines: lines('Excuse me. Could I tell you something about my food?', 'Of course. What’s the problem?', 'My chicken pasta is cold and the chicken looks a little undercooked.', 'I’m very sorry about that. That shouldn’t happen. Let me take it back to the kitchen.', 'Thank you.', 'Would you like the same dish again or something different?', 'The same dish is fine, but please make sure it’s cooked well.', 'No problem. I’ll tell the chef. Thank you for your patience.', 'Thanks for helping.', 'While you wait, can I offer you a free drink? Maybe a soft drink or some water?', 'A glass of water would be great. Thank you.', 'Of course. I’ll bring that right away. … Here is your new chicken pasta. Could you check if it’s okay now?', 'Yes, it’s hot and tastes good now.', 'Wonderful. We also removed it from your bill.', 'Oh, thank you very much.', 'You’re welcome. Enjoy the rest of your meal.'), cue: 'Watch once, then listen and repeat.' },
  { type: 'vocab', tag: 'Vocabulary', title: 'New vocabulary 1', words: [['undercooked', 'not cooked enough'], ['dish', 'a type of prepared food'], ['kitchen', 'the place where food is cooked'], ['chef', 'the main cook in a restaurant'], ['patience', 'waiting calmly'], ['offer', 'to give something'], ['free drink', 'a drink with no cost'], ['bill', 'the paper showing the total cost'], ['remove from the bill', 'not charge money for something'], ['make sure', 'check carefully']], cue: 'Drill pronunciation.' },
  { type: 'quiz', tag: 'Practice 2', title: 'Watch again and do the quiz', questions: [
    q('What was wrong with the pasta?', ['It was too spicy', 'It was cold', 'It was expensive'], 1),
    q('What did the waiter offer the customer?', ['A dessert', 'A free drink', 'Another table'], 1),
    q('What happened at the end?', ['The customer left angry', 'The food stayed cold', 'The restaurant removed the dish from the bill'], 2),
    q('The chicken pasta was ____.', ['cold', 'burned', 'salty'], 0),
    q('The waiter offered a free ____.', ['dessert', 'drink', 'meal'], 1),
    q('The customer asked for a different dish.', ['True', 'False'], 1),
    q('The waiter listened politely and solved the problem.', ['True', 'False'], 0)], cue: 'Ask students to justify answers.' },
  { type: 'choose', tag: 'Practice 2', title: 'Match words and definitions', intro: 'Read and choose the correct picture.', groups: [['undercooked', 'not cooked enough'], ['chef', 'the main cook in a restaurant'], ['patience', 'waiting calmly'], ['offer', 'to give something'], ['bill', 'the paper showing the total cost']], cue: 'Do it without looking back.' },
  { type: 'dialogue', tag: 'Role-play', title: 'Food order problems', intro: 'Watch, practise reading it, then role-play it.', youtube: 'https://www.youtube.com/shorts/sHpARrjhGj4', search: 'Wrong Food Order English for Diners English Is Fun shorts', lines: lines('Excuse me. I think there’s a mistake with my order.', 'I’m sorry about that. What seems to be the problem?', 'I ordered the chicken sandwich, but this looks like beef.', 'Let me check your order. You’re right. That is beef. I apologize.', 'It’s okay. Can I please get the chicken sandwich instead?', 'Of course. I’ll take this back and bring the correct one right away.', 'Also, could I get some extra napkins, please?', 'Sure. I’ll bring napkins with your sandwich.', 'Is the chicken sandwich spicy?', 'No, it’s not spicy. It’s made with a mild sauce.', 'That sounds good. I’m looking forward to it.'), cue: 'Pairs swap roles.' },
  { type: 'dialogue', tag: 'Listening', title: 'Listening: undercooked steak surprise', listening: true, lines: lines('Excuse me, I ordered my steak medium, but it’s almost rare.', 'I apologize for that. Would you like me to have it cooked a bit more?', 'Yes, I would appreciate that. Thank you.', 'No problem. I’ll take it back to the kitchen right away.', 'Thanks. While you’re at it, could you also bring me some fresh fries?', 'Certainly, I’ll have everything sorted for you as quickly as possible.'), cue: 'Listen with the text hidden.' },
  { type: 'quiz', tag: 'Listening', title: 'Choose the correct answer', questions: [
    q('How did the customer want the steak cooked?', ['Rare', 'Medium', 'Well done'], 1),
    q('What was wrong with the steak?', ['It was cold', 'It was burned', 'It was almost rare'], 2),
    q('What did the waiter do?', ['Ignored the customer', 'Apologized and offered help', 'Changed the table'], 1),
    q('What else did the customer ask for?', ['Salad', 'Soup', 'Fresh fries'], 2),
    q('Where would the waiter take the steak?', ['To the manager', 'To the kitchen', 'To another customer'], 1)], cue: 'Replay the audio if needed.' },
  { type: 'vocab', tag: 'Vocabulary', title: 'New vocabulary 2', words: [['medium', 'steak cooked at the middle level'], ['rare', 'meat cooked very lightly'], ['apologize', 'to say sorry'], ['appreciate', 'to be thankful for something'], ['kitchen', 'the place where food is prepared'], ['fresh fries', 'newly cooked potato fries'], ['certainly', 'of course'], ['sorted', 'fixed or arranged correctly'], ['right away', 'immediately'], ['as quickly as possible', 'very fast']], cue: 'Students make one sentence per word.' },
  { type: 'phrases', tag: 'New language', title: 'Apologies in a restaurant', columns: [
    ['Apologizing', ['I’m very sorry for the inconvenience.', 'I apologize for the mistake.', 'That’s our fault.', 'I’m sorry we didn’t meet your expectations.', 'Please accept our apologies.']],
    ['Accepting an apology', ['That’s okay.', 'Thank you.', 'I appreciate your apology.', 'It’s alright.', 'No worries.']],
    ['Refusing an apology', ['I’m still not happy with this.', 'That’s not acceptable.', 'I don’t think that’s enough.', 'I would like a better solution.', 'I’m disappointed.']]], cue: 'Practise polite and firm intonation.' },
  { type: 'unjumble', tag: 'Practice 3', title: 'Unjumble the complaints', sentences: ['This dish is too spicy.', 'There’s a mistake with my order.', 'The chicken sandwich is too spicy.', 'The food is completely cold.', 'The steak is overcooked.', 'The steak is undercooked.', 'This is the wrong order.'], cue: 'Read each sentence aloud once built.' },
  { type: 'sort', tag: 'Practice 4', title: 'Sort the sentences', groups: [['Explaining the problem', 'There seems to be a mistake.', 'I’m afraid I can’t eat this.'], ['Making a request', 'Would you mind waiting?', 'Could you possibly bring me a cloth?', 'I’d like to order something else, please.'], ['Responding to the apology', 'It’s not your fault.', 'Don’t worry about it.'], ['Making an apology', 'I’m terribly sorry.', 'I do apologize.']], cue: 'Add one more sentence to each group.' },
  { type: 'sort', tag: 'Practice 5', title: 'What would you say?', groups: [
    ['I’ve been waiting too long', 'Sorry, could you check on our order, please?', 'Sorry, could you tell us how long our order will take?'],
    ['The waiter doesn’t notice you', 'Excuse me, could you help us, please?', 'Sorry, could we have a moment?'],
    ['I want to take the food home', 'Could I get this to go, please?', 'Can I have a box for the rest of the food?'],
    ['I need more time to order', 'Could you give us a few more minutes, please?', 'Sorry, I’m not ready yet. Give me a bit more time, please.'],
    ['Is the sauce included?', 'Is the sauce included in the price?', 'Do I need to pay extra for the sauce?'],
    ['The music is too loud', 'Excuse me, the music is a bit loud. Could you turn it down, please?', 'Could you turn the music down, please?'],
    ['My soup is cold', 'Excuse me, the soup is cold, could you heat it, please?']], cue: 'Role-play one situation.' },
  { type: 'writing', tag: 'Writing', title: 'Writing: complaint email', intro: 'You had a problem at a restaurant last weekend. Email the manager in 40–60 words.', include: ['where you went', 'what the problem was', 'what the waiter did', 'what you want the restaurant to do'], starters: ['I visited your restaurant on…', 'There was a problem with…', 'The food was…', 'The waiter…', 'I would like…'], cue: 'Peer-check against the four points.' },
  { type: 'thanks', title: 'Thank You!', sub: 'What new word or expression did you learn today?', cue: 'Collect one word from each student.' },
]

export const slides = raw.flatMap((s, i) => {
  if (s.listening) return [{ ...s, questions: raw[i + 1].questions }]
  return raw[i - 1]?.listening ? [] : [s]
})
