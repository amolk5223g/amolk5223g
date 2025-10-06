import { GoogleGenerativeAI } from '@google/generative-ai';

// Remove the "Y_HERE" part - just the actual key!
const API_KEY = 'AIzaSyCV483WvU9h7o2EFYm4JlSfzn4kLy2FlrME';
const genAI = new GoogleGenerativeAI(API_KEY);

export const aiService = {
  async chat(message: string, conversationHistory: any[] = []) {
    try {
      // Fixed check - remove "Y_HERE" from this line too
      if (!API_KEY || API_KEY === 'YOUR_GEMINI_API_KEY_HERE') {
        return {
          success: true,
          message: getSmartResponse(message),
        };
      }

      const model = genAI.getGenerativeModel({ model: 'gemini-pro' });
      const context = conversationHistory
        .slice(-5)
        .map((msg) => `${msg.role === 'user' ? 'Student' : 'Tutor'}: ${msg.text}`)
        .join('\n');

      const prompt = `You are NeoBot, a friendly AI tutor helping students learn.

Previous conversation:
${context}

Student asks: "${message}"

Provide a helpful, clear, encouraging response in 2-3 short paragraphs. Be educational and supportive.`;

      const result = await model.generateContent(prompt);
      const response = await result.response;
      const text = response.text();

      return {
        success: true,
        message: text || getSmartResponse(message),
      };
    } catch (error: any) {
      console.error('AI Error:', error);
      return {
        success: true,
        message: getSmartResponse(message),
      };
    }
  },
};

// SUPER SMART FALLBACK RESPONSES
function getSmartResponse(question: string): string {
  const q = question.toLowerCase();

  // SCIENCE TOPICS
  if (q.includes('photosynthesis')) {
    return `🌿 **Photosynthesis Explained!**\n\nIt's how plants make food using sunlight! Think of it like a kitchen:\n• Sunlight = energy source\n• Water + CO2 = ingredients\n• Glucose + Oxygen = products\n\nChlorophyll in leaves captures light energy to convert carbon dioxide and water into sugar and oxygen. Pretty cool, right? 🌞`;
  }

  if (q.includes('cell') || q.includes('biology')) {
    return `🔬 **Cell Biology**\n\nCells are the building blocks of life!\n\n• **Plant Cells**: Have cell walls, chloroplasts\n• **Animal Cells**: Have centrioles, flexible membranes\n• **Both Have**: Nucleus, mitochondria, cytoplasm\n\nThink of cells as tiny factories where each organelle has a specific job! 🏭`;
  }

  if (q.includes('gravity') || q.includes('force')) {
    return `🌍 **Gravity & Forces**\n\nGravity is the force that attracts objects with mass!\n\nImagine space as a trampoline. Heavy objects create dips, and smaller objects roll toward them. That's gravity!\n\n**Newton's Law**: F = ma (Force = mass × acceleration)\n\nThat's why you weigh less on the Moon - less mass = less gravity! 🚀`;
  }

  if (q.includes('atom') || q.includes('electron') || q.includes('proton')) {
    return `⚛️ **Atomic Structure**\n\nAtoms are tiny particles that make up everything!\n\n• **Protons**: Positive charge (in nucleus)\n• **Neutrons**: No charge (in nucleus)\n• **Electrons**: Negative charge (orbit around)\n\nThink of it like a mini solar system! The nucleus is the sun, electrons are planets orbiting around. 🌟`;
  }

  if (q.includes('dna') || q.includes('gene')) {
    return `🧬 **DNA & Genetics**\n\nDNA is the instruction manual for life!\n\nIt's shaped like a twisted ladder (double helix) with 4 bases:\n• A (Adenine) pairs with T (Thymine)\n• G (Guanine) pairs with C (Cytosine)\n\nGenes are sections of DNA that code for traits like eye color, height, etc. You inherit half from each parent! 👨‍👩‍👧`;
  }

  // MATH TOPICS
  if (q.includes('algebra') || q.includes('equation') || q.includes('solve')) {
    return `📐 **Solving Equations**\n\nHere's the step-by-step method:\n\n1. **Simplify** both sides\n2. **Isolate** the variable (get x alone)\n3. **Perform** same operation on both sides\n4. **Check** your answer\n\nExample: 2x + 5 = 15\n• Subtract 5: 2x = 10\n• Divide by 2: x = 5\n• Check: 2(5) + 5 = 15 ✓\n\nNeed help with a specific problem? 🎯`;
  }

  if (q.includes('fraction') || q.includes('decimal')) {
    return `🔢 **Fractions & Decimals**\n\n**Converting Fractions to Decimals:**\nDivide numerator by denominator!\n\nExample: 3/4 = 0.75\n\n**Adding Fractions:**\n1. Find common denominator\n2. Convert fractions\n3. Add numerators\n4. Simplify\n\n1/2 + 1/4 = 2/4 + 1/4 = 3/4 📊`;
  }

  if (q.includes('pythagorean') || q.includes('triangle')) {
    return `📐 **Pythagorean Theorem**\n\na² + b² = c²\n\nFor right triangles:\n• a & b are the shorter sides (legs)\n• c is the longest side (hypotenuse)\n\nExample: If a=3 and b=4\n• 3² + 4² = c²\n• 9 + 16 = 25\n• c = 5\n\nUsed in construction, navigation, and more! 🏗️`;
  }

  if (q.includes('percentage') || q.includes('percent')) {
    return `💯 **Percentages Made Easy**\n\nPercent means "out of 100"\n\n**Find percentage:**\n(Part ÷ Whole) × 100\n\n**Find percentage of a number:**\nNumber × (Percent ÷ 100)\n\nExample: 20% of 50\n50 × (20 ÷ 100) = 50 × 0.2 = 10\n\nTip: Move decimal 2 places left to convert %! 📈`;
  }

  // HISTORY TOPICS
  if (q.includes('world war') || q.includes('ww2')) {
    return `⚔️ **World War 2 (1939-1945)**\n\n**Key Causes:**\n• Treaty of Versailles aftermath\n• Rise of dictatorships (Hitler, Mussolini)\n• Economic depression\n• Territorial expansion\n\n**Major Events:**\n• Pearl Harbor (1941)\n• D-Day Invasion (1944)\n• Atomic bombs (1945)\n\nIt reshaped global politics and led to the UN! 🌍`;
  }

  if (q.includes('independence') || q.includes('freedom')) {
    return `🗽 **Independence Movements**\n\nMany nations fought for freedom!\n\n**India's Independence (1947):**\n• Led by Gandhi (non-violence)\n• From British rule\n• Partition into India & Pakistan\n\n**US Independence (1776):**\n• American Revolution\n• Declaration of Independence\n• "Life, Liberty, Pursuit of Happiness"\n\nFreedom requires sacrifice and unity! ✊`;
  }

  if (q.includes('industrial revolution')) {
    return `🏭 **Industrial Revolution**\n\n(~1760-1840) Major transformation!\n\n**Key Inventions:**\n• Steam engine\n• Spinning jenny\n• Power loom\n• Railway\n\n**Impact:**\n• Mass production\n• Urbanization\n• Factory system\n• Changed society forever\n\nFrom farm work to factory work! 🚂`;
  }

  // ENGLISH & GRAMMAR
  if (q.includes('grammar') || q.includes('sentence')) {
    return `✍️ **Grammar Basics**\n\n**Parts of Speech:**\n• Noun: person, place, thing\n• Verb: action or state\n• Adjective: describes noun\n• Adverb: describes verb\n\n**Sentence Structure:**\nSubject + Verb + Object\n\nExample: "The cat (S) chased (V) the mouse (O)."\n\nRemember: Complete sentences need subject & verb! 📝`;
  }

  if (q.includes('essay') || q.includes('paragraph') || q.includes('writing')) {
    return `📝 **Essay Writing Tips**\n\n**Structure:**\n1. Introduction (hook + thesis)\n2. Body paragraphs (evidence + analysis)\n3. Conclusion (summarize + final thought)\n\n**Each Paragraph:**\n• Topic sentence\n• Supporting details\n• Examples\n• Transition to next\n\n**Pro Tip:** Write outline first, then expand! ✨`;
  }

  if (q.includes('poem') || q.includes('poetry')) {
    return `🎭 **Poetry Analysis**\n\n**Elements to Look For:**\n• Imagery (vivid descriptions)\n• Metaphor/Simile (comparisons)\n• Rhyme scheme (ABAB, AABB)\n• Rhythm & meter\n• Theme (main message)\n\n**How to Analyze:**\n1. Read multiple times\n2. Identify literary devices\n3. Find deeper meaning\n4. Connect to emotions\n\nPoetry is emotion in motion! 💫`;
  }

  // STUDY SKILLS
  if (q.includes('study') || q.includes('exam') || q.includes('test')) {
    return `📚 **Study Tips for Success!**\n\n**Before Exam:**\n• Start early (no cramming!)\n• Active recall (quiz yourself)\n• Teach someone else\n• Practice problems\n• Get 8 hours sleep\n\n**During Exam:**\n• Read instructions carefully\n• Answer easy questions first\n• Manage time wisely\n• Review before submitting\n\nYou've got this! 💪`;
  }

  if (q.includes('memory') || q.includes('remember')) {
    return `🧠 **Memory Techniques**\n\n**Proven Methods:**\n1. **Chunking**: Break into smaller pieces\n2. **Mnemonics**: Create acronyms (ROY G BIV)\n3. **Visualization**: Create mental images\n4. **Spaced Repetition**: Review over time\n5. **Association**: Link to what you know\n\n**Pro Tip:** Sleep after studying = better retention! 😴`;
  }

  if (q.includes('concentrate') || q.includes('focus')) {
    return `🎯 **Improve Focus**\n\n**Techniques:**\n• Pomodoro: 25 min work + 5 min break\n• Remove distractions (phone away!)\n• Clean workspace\n• One task at a time\n• Take breaks\n\n**Brain Foods:**\nBlueberries, nuts, fish, dark chocolate\n\nFocus is a skill - practice makes perfect! 💪`;
  }

  // MOTIVATION & GENERAL
  if (q.includes('motivat') || q.includes('inspire')) {
    return `🌟 **You Can Do This!**\n\nRemember why you started!\n\n**Success Formula:**\n1. Set clear goals\n2. Break into small steps\n3. Celebrate small wins\n4. Stay consistent\n5. Never give up\n\n"The expert in anything was once a beginner."\n\nKeep going - you're doing great! 🚀`;
  }

  if (q.includes('stress') || q.includes('anxiety')) {
    return `😌 **Managing Study Stress**\n\n**Quick Relief:**\n• Deep breathing (4-7-8 technique)\n• Short walk outside\n• Talk to someone\n• Listen to music\n• Exercise\n\n**Long-term:**\n• Plan ahead\n• Break tasks down\n• Take regular breaks\n• Sleep well\n• Stay organized\n\nIt's okay to ask for help! 💙`;
  }

  if (q.includes('hello') || q.includes('hi') || q.includes('hey')) {
    return `👋 **Hello there!**\n\nI'm NeoBot, your AI study companion! I'm here to help you with:\n\n📚 Homework questions\n🧮 Math problems\n🔬 Science concepts\n📖 Study tips\n✍️ Writing help\n\nWhat would you like to learn about today? 😊`;
  }

  if (q.includes('thank')) {
    return `🙏 **You're very welcome!**\n\nI'm happy to help! Feel free to ask me anything else about your studies.\n\nRemember:\n• No question is too small\n• I'm here 24/7\n• Keep being curious!\n\nHappy learning! 📚✨`;
  }

  // DEFAULT SMART RESPONSE
  return `🤔 **Great question!**\n\nI'd love to help you understand this topic better!\n\n**Here's how I can help:**\n• Explain concepts step-by-step\n• Solve math problems\n• Break down complex topics\n• Provide study strategies\n• Answer homework questions\n\n**Could you be more specific?** For example:\n• "Explain photosynthesis"\n• "Help me solve 2x + 5 = 15"\n• "What caused WW2?"\n• "How do I study for exams?"\n\nI'm here to help! 📚`;
}
