/*
    Voice Assistant Chatbot - Configuration
    Developed by: RSK World
    Website: https://rskworld.in
    Email: help@rskworld.in
    Phone: +91 93305 39277
    Year: 2026
*/

// Configuration object for Voice Assistant Chatbot
const VoiceAssistantConfig = {
    // Speech Recognition Settings
    recognition: {
        continuous: false,
        interimResults: false,
        lang: 'en-US',
        maxAlternatives: 1
    },

    // Text-to-Speech Default Settings
    tts: {
        defaultRate: 1.0,
        defaultPitch: 1.0,
        defaultVolume: 1.0,
        minRate: 0.5,
        maxRate: 2.0,
        minPitch: 0,
        maxPitch: 2.0,
        minVolume: 0,
        maxVolume: 1.0
    },

    // UI Settings
    ui: {
        animationDuration: 300,
        messageDelay: 500,
        maxMessageLength: 1000
    },

    // Voice Commands Configuration
    commands: {
        greetings: ['hello', 'hi', 'hey', 'greetings'],
        time: ['time', 'what time', 'current time'],
        date: ['date', 'what date', 'today'],
        weather: ['weather', 'temperature', 'forecast'],
        help: ['help', 'assist', 'support', 'commands'],
        goodbye: ['bye', 'goodbye', 'see you', 'farewell'],
        joke: ['joke', 'funny', 'humor', 'laugh'],
        math: ['calculate', 'math', 'compute', 'plus', 'minus', 'times', 'divided']
    },

    // Response Templates
    responses: {
        default: [
            "That's interesting! Tell me more.",
            "I understand. How can I help you further?",
            "I see. Is there anything specific you'd like to know?",
            "Thanks for sharing that! What else can I assist you with?",
            "I'm here to help! Feel free to ask me anything."
        ],
        error: "I'm sorry, I encountered an error. Please try again.",
        noRecognition: "I didn't catch that. Could you please repeat?",
        unsupported: "This feature is not supported in your browser."
    },

    // Developer Information
    developer: {
        name: "RSK World",
        website: "https://rskworld.in",
        email: "help@rskworld.in",
        phone: "+91 93305 39277",
        year: 2026
    }
};

// Export for use in other files (if using modules)
if (typeof module !== 'undefined' && module.exports) {
    module.exports = VoiceAssistantConfig;
}

