/**
 * The 25 topics of the C1 Vocabulary module. Topics are grouped by what the words
 * help a learner do (argue, evaluate, describe change…), so they work in both
 * IELTS Writing and Speaking. Tasks are original.
 */
export const C1_TOPIC_META = [
  { number: 1, slug: "argument-persuasion", title: "Argument and Persuasion", focus: "Build, support and challenge an argument.", task: "Write two sentences that argue for or against banning cars from city centres." },
  { number: 2, slug: "cause-effect", title: "Cause and Effect", focus: "Explain why things happen and what follows from them.", task: "Explain one cause and one effect of rising housing costs." },
  { number: 3, slug: "change-development", title: "Change and Development", focus: "Describe how things grow, decline or transform.", task: "Describe how your town or city has changed in the last ten years." },
  { number: 4, slug: "certainty-doubt", title: "Certainty and Doubt", focus: "Show how sure you are and hedge your claims.", task: "Give a careful, hedged prediction about how people will work in 2040." },
  { number: 5, slug: "evaluation-criticism", title: "Evaluation and Criticism", focus: "Judge ideas, work and decisions fairly.", task: "Evaluate a film, book or app you used recently, mentioning one strength and one weakness." },
  { number: 6, slug: "emotions-attitudes", title: "Emotions and Attitudes", focus: "Describe feelings and reactions precisely.", task: "Describe how you felt before and after an important exam or interview." },
  { number: 7, slug: "character-personality", title: "Character and Personality", focus: "Describe people's character in depth.", task: "Describe the character of someone you admire." },
  { number: 8, slug: "communication-discourse", title: "Communication and Discussion", focus: "Talk about how people express ideas and discuss.", task: "Describe a discussion where people disagreed and how it ended." },
  { number: 9, slug: "conflict-resolution", title: "Conflict and Resolution", focus: "Describe disputes and how they are settled.", task: "Explain how two neighbours could settle a disagreement about noise." },
  { number: 10, slug: "power-influence", title: "Power and Influence", focus: "Discuss authority, control and influence.", task: "Discuss whether large technology companies have too much influence." },
  { number: 11, slug: "decisions-risk", title: "Decisions and Risk", focus: "Talk about choices, priorities and risks.", task: "Describe a difficult decision and the risks you considered." },
  { number: 12, slug: "success-failure", title: "Success and Failure", focus: "Describe achievement, setbacks and progress.", task: "Explain what a failure taught you or someone you know." },
  { number: 13, slug: "time-sequence", title: "Time and Sequence", focus: "Describe timing, order and duration precisely.", task: "Describe the stages of a project you completed." },
  { number: 14, slug: "quantity-degree", title: "Quantity and Degree", focus: "Describe amounts, size and intensity accurately.", task: "Describe how much screen time young people have and whether it is too much." },
  { number: 15, slug: "comparison-contrast", title: "Comparison and Contrast", focus: "Compare and contrast ideas, places and options.", task: "Compare studying online with studying in a classroom." },
  { number: 16, slug: "problems-solutions", title: "Problems and Solutions", focus: "Describe problems and propose workable solutions.", task: "Propose a solution to traffic congestion in a large city." },
  { number: 17, slug: "ethics-morality", title: "Ethics and Morality", focus: "Discuss right and wrong, fairness and values.", task: "Discuss whether it is ever acceptable to lie." },
  { number: 18, slug: "knowledge-learning", title: "Knowledge and Learning", focus: "Talk about understanding, skills and expertise.", task: "Describe the best way you have found to learn a new skill." },
  { number: 19, slug: "thinking-perception", title: "Thinking and Perception", focus: "Describe how people think, notice and interpret.", task: "Explain why two people can see the same event very differently." },
  { number: 20, slug: "relationships-behaviour", title: "Relationships and Social Behaviour", focus: "Describe how people behave towards each other.", task: "Describe what makes a friendship last." },
  { number: 21, slug: "money-economy", title: "Money and the Economy", focus: "Discuss finance, wealth and economic trends.", task: "Explain how rising prices affect ordinary families." },
  { number: 22, slug: "law-rules", title: "Law and Rules", focus: "Talk about rules, rights and how they are enforced.", task: "Discuss whether stricter rules always lead to better behaviour." },
  { number: 23, slug: "nature-science", title: "Nature and the Natural World", focus: "Describe natural processes and the environment.", task: "Describe a natural place and the threats it faces." },
  { number: 24, slug: "mind-wellbeing", title: "Mind and Wellbeing", focus: "Discuss stress, mental health and wellbeing.", task: "Suggest ways students can cope with stress during exams." },
  { number: 25, slug: "trends-data", title: "Trends and Data", focus: "Describe statistics, trends and figures.", task: "Describe a trend you have noticed in your country, using figures if you can." },
] as const;

export type C1Slug = (typeof C1_TOPIC_META)[number]["slug"];
