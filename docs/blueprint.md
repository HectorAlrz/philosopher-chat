# **App Name**: PhilosopherChat

## Core Features:

- Philosopher Selection: Allow the user to choose a philosopher to chat with from a predefined list.
- Real-time Chat via Websockets: Implement a real-time chat interface using Websockets for seamless communication between the user and the selected philosopher persona. Focus on the text exchange between both parties.
- Philosopher Persona LLM Integration: Integrate with a LLM to generate responses in the style of the chosen philosopher. This component is responsible for receiving the prompt and formulating an answer in the style of the chosen Philosopher persona. Use 'tool' in the description, as LLM reasoning may influence output.
- Response Streaming: Stream the LLM's generated responses to the user in real-time for a more engaging experience.
- Connection status: Indicate the Websocket connection status to help users understand the underlying mechanisms.
- React Query Connections: Use react query for the connections
- Development Steps Markdown: Create a md whith the steps you made, so we can add or complete steps and you can reference that place

## Style Guidelines:

- Primary color: Dark slate blue (#37474F) to create a thoughtful and intellectual atmosphere.
- Background color: Light gray (#ECEFF1), a very desaturated version of the primary color, for a clean, readable layout.
- Accent color: Mustard yellow (#FFB300) to highlight the active philosopher's name or user prompts.
- Headline font: 'Literata', a serif font with a literary, slightly vintage feel.
- Body font: 'Inter', a sans-serif font, selected for enhanced readability during extended dialogues.
- Use simple, line-based icons to represent different philosophers.
- A clean and intuitive layout that puts focus on the real-time chat exchange. Use of conversational bubbles for messages.
- Subtle typing animation to indicate the philosopher is 'thinking' and generating a response.