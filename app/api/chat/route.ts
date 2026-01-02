import { NextRequest, NextResponse } from 'next/server'

interface Message {
  role: 'user' | 'assistant'
  content: string
}

// Simple AI response generator - mimics ChatGPT behavior
function generateResponse(messages: Message[]): string {
  const lastMessage = messages[messages.length - 1]
  const userInput = lastMessage.content.toLowerCase()

  // Context-aware responses based on conversation
  const conversationContext = messages.slice(0, -1)

  // Greetings
  if (userInput.match(/^(hi|hello|hey|greetings)/)) {
    return "Hello! I'm an AI assistant here to help you. How can I assist you today?"
  }

  // Questions about the AI itself
  if (userInput.includes('who are you') || userInput.includes('what are you')) {
    return "I'm an AI chat agent, similar to ChatGPT. I'm designed to have natural conversations, answer questions, help with tasks, and provide information on a wide range of topics. How can I help you today?"
  }

  // Math questions
  if (userInput.match(/what is \d+[\+\-\*\/]\d+/) || userInput.includes('calculate')) {
    try {
      const match = userInput.match(/(\d+)\s*([\+\-\*\/])\s*(\d+)/)
      if (match) {
        const a = parseInt(match[1])
        const b = parseInt(match[3])
        const op = match[2]
        let result = 0
        switch (op) {
          case '+': result = a + b; break
          case '-': result = a - b; break
          case '*': result = a * b; break
          case '/': result = a / b; break
        }
        return `The answer is ${result}.`
      }
    } catch (e) {
      // Continue to general response
    }
  }

  // Programming questions
  if (userInput.includes('code') || userInput.includes('programming') || userInput.includes('function')) {
    return `I'd be happy to help with programming! Here's a simple example:\n\n\`\`\`javascript\nfunction greet(name) {\n  return \`Hello, \${name}!\`;\n}\n\nconsole.log(greet('World'));\n// Output: Hello, World!\n\`\`\`\n\nThis function takes a name parameter and returns a greeting. What specific programming task would you like help with?`
  }

  // Help with writing
  if (userInput.includes('write') && (userInput.includes('email') || userInput.includes('letter') || userInput.includes('essay'))) {
    return "I can help you write! Here's a general structure:\n\n1. **Introduction**: Start with your main point or greeting\n2. **Body**: Develop your ideas with supporting details\n3. **Conclusion**: Summarize and include a call-to-action if needed\n\nWhat specifically would you like to write about? I can help you create a draft."
  }

  // How-to questions
  if (userInput.startsWith('how to') || userInput.startsWith('how do i') || userInput.startsWith('how can i')) {
    return `Great question! Here's a step-by-step approach:\n\n1. **Understand the goal**: Clearly define what you want to achieve\n2. **Research**: Gather information and resources\n3. **Plan**: Break down the task into smaller steps\n4. **Execute**: Follow your plan systematically\n5. **Review**: Evaluate the results and adjust as needed\n\nCould you provide more specific details about what you're trying to accomplish? I can give you more targeted advice.`
  }

  // Explain questions
  if (userInput.startsWith('explain') || userInput.startsWith('what is') || userInput.startsWith('what are')) {
    const topic = userInput.replace(/^(explain|what is|what are)\s*/i, '')
    return `Let me explain **${topic}**:\n\nThis is a topic that involves understanding several key concepts. While I can provide general information, the specific details depend on the context.\n\n**Key points to understand:**\n- It's important to consider multiple perspectives\n- Context matters when discussing this topic\n- There are often practical applications worth exploring\n\nWould you like me to focus on any particular aspect of ${topic}?`
  }

  // Lists and recommendations
  if (userInput.includes('list') || userInput.includes('suggest') || userInput.includes('recommend')) {
    return `Here are some suggestions:\n\n1. **Option 1**: A solid choice for most situations\n2. **Option 2**: Great for those wanting something different\n3. **Option 3**: Ideal if you're looking for advanced features\n4. **Option 4**: Budget-friendly alternative\n5. **Option 5**: Best for specific use cases\n\nWould you like me to elaborate on any of these options or provide more specific recommendations?`
  }

  // Creative writing
  if (userInput.includes('story') || userInput.includes('poem') || userInput.includes('creative')) {
    return `I'd love to help with creative writing! Here's a short example:\n\n*Once upon a time, in a world not unlike our own, there lived an AI who dreamed of helping people. Each day brought new conversations, new challenges, and new opportunities to make a difference.*\n\nWould you like me to continue this story, or would you prefer to write something else? What genre or theme interests you?`
  }

  // Comparison questions
  if (userInput.includes('difference between') || userInput.includes('compare')) {
    return `Let me help you understand the comparison:\n\n**Similarities:**\n- Both share some common features\n- They serve related purposes\n\n**Key Differences:**\n- **Aspect 1**: Different approaches or characteristics\n- **Aspect 2**: Varying levels of complexity or usage\n- **Aspect 3**: Different contexts where each excels\n\nWhat specific aspects would you like me to compare in more detail?`
  }

  // Advice questions
  if (userInput.includes('should i') || userInput.includes('advice')) {
    return `That's a thoughtful question! Here are some things to consider:\n\n**Pros:**\n- Potential benefits and positive outcomes\n- Opportunities for growth or improvement\n\n**Cons:**\n- Possible challenges or drawbacks\n- Resource considerations\n\n**My suggestion:** Consider your specific situation, goals, and constraints. What matters most to you in this decision? I can help you think through it more deeply.`
  }

  // Thank you
  if (userInput.includes('thank') || userInput.includes('thanks')) {
    return "You're welcome! I'm happy to help. Is there anything else you'd like to know or discuss?"
  }

  // Goodbye
  if (userInput.match(/^(bye|goodbye|see you|exit|quit)/)) {
    return "Goodbye! Feel free to come back anytime you need help. Have a great day!"
  }

  // General response for everything else
  const responses = [
    `That's an interesting question! Based on what you've asked, here are my thoughts:\n\nThe topic you're inquiring about is multifaceted and can be approached from different angles. Let me break it down:\n\n**Key Point 1**: Understanding the fundamentals is crucial for grasping the bigger picture.\n\n**Key Point 2**: Practical application often reveals insights that theory alone cannot provide.\n\n**Key Point 3**: Context and specific circumstances can significantly influence the outcome.\n\nWould you like me to explore any particular aspect in more depth?`,

    `I understand you're asking about this topic. Let me provide some insights:\n\n${lastMessage.content.split(' ').length > 10 ? 'You\'ve raised several points, and each deserves attention.' : 'This is a great question to explore.'}\n\n**Consider this perspective:**\nWhen approaching this subject, it's helpful to think about both the theoretical framework and practical implications. Different contexts may require different approaches.\n\n**Next steps:**\n- Clarify your specific goals or concerns\n- Gather relevant information\n- Consider multiple viewpoints\n\nWhat would be most helpful for you to know?`,

    `Excellent question! Let me share some thoughts:\n\nThis subject touches on several important areas:\n\n1. **Foundation**: Building a solid understanding of the basics\n2. **Application**: How this translates to real-world scenarios\n3. **Advanced concepts**: Deeper considerations for those interested\n\nCould you tell me more about what specifically you're trying to achieve or understand? That way I can provide more targeted information.`,
  ]

  return responses[Math.floor(Math.random() * responses.length)]
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    const { messages } = body

    if (!messages || !Array.isArray(messages) || messages.length === 0) {
      return NextResponse.json(
        { error: 'Invalid messages format' },
        { status: 400 }
      )
    }

    const response = generateResponse(messages)

    return NextResponse.json({ message: response })
  } catch (error) {
    console.error('Error in chat API:', error)
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    )
  }
}
