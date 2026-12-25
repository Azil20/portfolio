// Med's built-in answers, used when the AI service can't be reached.
// Matching is on whole words, so "machine" is not read as "hi" nor "language" as "age".

import { EMAIL, PHONE, getAge } from '../data/profile.ts';

type Lang = 'en' | 'fr';

interface Topic {
  words: string[];
  answer: Record<Lang, () => string>;
}

// Most specific first: the first topic with a matching word wins.
const TOPICS: Topic[] = [
  {
    words: ['bma', 'mental', 'mentale', 'distilbert'],
    answer: {
      en: () => 'BMA is a mental health support chatbot in Arabic, French and English, built by a team of three. It checks every message for crisis signals first, then two fine-tuned DistilBERT models read intent and emotion.',
      fr: () => "BMA est un chatbot de soutien en santé mentale en arabe, français et anglais, réalisé à trois. Il cherche d'abord les signaux de crise, puis deux modèles DistilBERT affinés lisent l'intention et l'émotion."
    }
  },
  {
    words: ['fraudguard', 'fraud', 'fraude', 'shap', 'smote'],
    answer: {
      en: () => 'FraudGuard detects credit card fraud in 284,807 transactions of which only 0.17% are fraudulent. It rebalances with SMOTE, compares four models and explains predictions with SHAP.',
      fr: () => 'FraudGuard détecte la fraude bancaire sur 284 807 transactions, dont 0,17 % seulement sont frauduleuses. Il rééquilibre avec SMOTE, compare quatre modèles et explique les prédictions avec SHAP.'
    }
  },
  {
    words: ['intelej', 'medical', 'médical', 'hospital', 'razi', 'rāzī'],
    answer: {
      en: () => 'IntelEJ is a medical centre web app with doctor and patient dashboards, appointments, and the Al-Rāzī assistant, in Arabic, French and English.',
      fr: () => "IntelEJ est une application de centre médical avec espaces médecin et patient, rendez-vous et l'assistant Al-Rāzī, en arabe, français et anglais."
    }
  },
  {
    words: ['cinematch', 'movie', 'movies', 'film', 'films', 'recommendation', 'recommandation'],
    answer: {
      en: () => 'CineMatch recommends films from a catalogue of 4,797. TF-IDF similarity picks 50 candidates, then TruncatedSVD re-ranks them to a top 5.',
      fr: () => 'CineMatch recommande des films parmi 4 797 titres. La similarité TF-IDF retient 50 candidats, puis TruncatedSVD les reclasse pour garder les 5 meilleurs.'
    }
  },
  {
    words: ['soukline', 'kafka', 'streaming'],
    answer: {
      en: () => "SoukLine monitors an online shop's logs in real time with a three-broker Kafka cluster and raises an alert when server errors pass 10%. It is a six-person project; Mohamed built the storefront and its failure mode.",
      fr: () => "SoukLine surveille en temps réel les logs d'une boutique en ligne avec un cluster Kafka de trois brokers et alerte quand les erreurs serveur dépassent 10 %. Projet à six ; Mohamed a réalisé le site et son mode panne."
    }
  },
  {
    words: ['certification', 'certifications', 'certified', 'certifié', 'oracle'],
    answer: {
      en: () => 'Mohamed holds two Oracle certifications: AI Database Foundations Associate and Cloud Infrastructure AI Foundations Associate.',
      fr: () => 'Mohamed a deux certifications Oracle : AI Database Foundations Associate et Cloud Infrastructure AI Foundations Associate.'
    }
  },
  {
    words: ['pfe', 'hire', 'hiring', 'recruit', 'recruter', 'recrutement', 'available', 'availability', 'disponible', 'disponibilité', 'disponibilités', 'contact', 'contacter', 'email', 'mail', 'phone', 'téléphone', 'joindre', 'reach'],
    answer: {
      en: () => `Mohamed is looking for a final-year internship (PFE) from February 2027 in AI, machine learning or big data. You can write to ${EMAIL} or call ${PHONE}.`,
      fr: () => `Mohamed cherche un stage de fin d'études (PFE) à partir de février 2027 en IA, machine learning ou big data. Vous pouvez écrire à ${EMAIL} ou appeler le ${PHONE}.`
    }
  },
  {
    words: ['internship', 'internships', 'stage', 'stages', 'experience', 'expérience', 'expériences', 'abhoer', 'onssa'],
    answer: {
      en: () => 'Mohamed did two internships in Béni Mellal: systems and networks at ABHOER (May to June 2024), and IT and data management at ONSSA (July to August 2023).',
      fr: () => 'Mohamed a fait deux stages à Béni Mellal : systèmes et réseaux à l’ABHOER (mai à juin 2024), puis informatique et gestion des données à l’ONSSA (juillet à août 2023).'
    }
  },
  {
    words: ['project', 'projects', 'projet', 'projets', 'portfolio', 'built', 'réalisations'],
    answer: {
      en: () => 'Mohamed has five projects here: BMA (mental health chatbot), FraudGuard (fraud detection), IntelEJ (medical centre app), CineMatch (film recommender) and SoukLine (Kafka log monitoring). Which one would you like to hear about?',
      fr: () => 'Mohamed présente cinq projets : BMA (chatbot de santé mentale), FraudGuard (détection de fraude), IntelEJ (centre médical), CineMatch (recommandation de films) et SoukLine (surveillance de logs avec Kafka). Lequel vous intéresse ?'
    }
  },
  {
    words: ['skill', 'skills', 'stack', 'tech', 'technical', 'technique', 'compétence', 'compétences', 'python', 'pytorch', 'spark'],
    answer: {
      en: () => 'Mohamed works mainly with Python, PyTorch, Scikit-Learn and Transformers for AI, Hadoop, Spark and Kafka for big data, and Flask, FastAPI and React for applications.',
      fr: () => 'Mohamed travaille surtout avec Python, PyTorch, Scikit-Learn et les Transformers pour l’IA, Hadoop, Spark et Kafka pour le big data, et Flask, FastAPI et React pour les applications.'
    }
  },
  {
    words: ['education', 'study', 'studies', 'degree', 'master', 'licence', 'bts', 'university', 'school', 'formation', 'formations', 'études', 'parcours', 'université', 'diplôme'],
    answer: {
      en: () => "Mohamed is in the final year of a Master's in Big Data and AI at Ibn Tofail University in Kenitra, after a Licence in Mathematics and Computer Science and a BTS in Systems and Networks.",
      fr: () => 'Mohamed est en dernière année de Master Big Data et IA à l’Université Ibn Tofaïl de Kénitra, après une Licence en sciences mathématiques et informatiques et un BTS Systèmes et Réseaux.'
    }
  },
  {
    words: ['born', 'birth', 'birthday', 'age', 'old', 'âge', 'naissance', 'né', 'anniversaire'],
    answer: {
      en: () => `Mohamed was born on June 10, 2004 in Morocco and is ${getAge()} years old.`,
      fr: () => `Mohamed est né le 10 juin 2004 au Maroc et a ${getAge()} ans.`
    }
  },
  {
    words: ['live', 'lives', 'location', 'city', 'where', 'based', 'habite', 'ville', 'où', 'rabat'],
    answer: {
      en: () => 'Mohamed lives in Rabat, Morocco, and studies in Kenitra.',
      fr: () => 'Mohamed habite à Rabat, au Maroc, et étudie à Kénitra.'
    }
  },
  {
    words: ['who', 'about', 'mohamed', 'azil', 'qui', 'profil', 'présente'],
    answer: {
      en: () => "Mohamed Azil is a final-year Master's student in Big Data and AI at Ibn Tofail University, looking for a final-year internship from February 2027.",
      fr: () => 'Mohamed Azil est étudiant en dernière année de Master Big Data et IA à l’Université Ibn Tofaïl et cherche un stage de fin d’études à partir de février 2027.'
    }
  }
];

const DEFAULT_ANSWER: Record<Lang, string> = {
  en: "I'm Med, Mohamed's assistant. Ask me about the projects, studies, skills or the internship search for February 2027.",
  fr: "Je suis Med, l'assistant de Mohamed. Posez-moi une question sur ses projets, ses études, ses compétences ou sa recherche de stage pour février 2027."
};

const FRENCH_WORDS = new Set('le la les un une des est sont quel quelle quels quelles où qui que quoi comment pourquoi quand bonjour salut merci son ses sur moi parle dis avec pour dans projets études stage compétences habite âge né'.split(' '));
const ENGLISH_WORDS = new Set('the is are what which where who how why when hello hi hey thanks his about tell me with for does do can you projects studies skills internship'.split(' '));

export function answerFromKnowledge(question: string, uiLang: Lang): string {
  const words: string[] = question.toLowerCase().normalize('NFC').match(/[\p{L}\p{N}]+/gu) ?? [];
  const french = words.filter((w) => FRENCH_WORDS.has(w)).length;
  const english = words.filter((w) => ENGLISH_WORDS.has(w)).length;
  const lang: Lang = french === english ? uiLang : french > english ? 'fr' : 'en';
  const topic = TOPICS.find((t) => t.words.some((w) => words.includes(w)));
  return topic ? topic.answer[lang]() : DEFAULT_ANSWER[lang];
}
