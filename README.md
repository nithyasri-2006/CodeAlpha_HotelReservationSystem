#  Premium Hotel Reservation System

LuxeStay is a modern, high-performance hotel booking platform designed to provide a seamless reservation experience. Built with a focus on aesthetics and utility, it features a dynamic room catalog, a multi-step booking engine, and an integrated AI Concierge to assist guests in finding their perfect stay.

## 🌟 Key Features

- **Dynamic Room Discovery**: Browse a curated selection of rooms categorized from Standard to Luxury Suites with real-time filtering and search.
- **AI-Powered Concierge**: An intelligent chat interface powered by Google Gemini that provides personalized room recommendations based on user needs.
- **Streamlined Booking Engine**: A secure, multi-step reservation workflow including stay duration calculations and simulated payment processing.
- **Reservation Management**: Users can view, track, and manage their upcoming stays via a dedicated dashboard with persistent local storage.
- **Responsive & Elegant UI**: A fully responsive interface built with Tailwind CSS, featuring glassmorphism effects and smooth transitions.

## 🛠️ Tech Stack

- **Frontend**: React 19, TypeScript
- **Styling**: Tailwind CSS
- **AI Integration**: Google GenAI SDK (Gemini API)
- **State Management**: React Hooks (useState, useEffect)
- **Persistence**: Browser LocalStorage

## 🚀 Getting Started

### Prerequisites

- Node.js (v18 or higher)
- A Google Gemini API Key

### Installation

1. Clone the repository:
   ```bash
   git clone https://github.com/your-username/luxestay.git
   cd luxestay
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Environment Setup:
   Create a `.env` file in the root directory and add your API key:
   ```env
   API_KEY=your_gemini_api_key_here
   ```

4. Start the development server:
   ```bash
   npm run dev
   ```

## 📂 Project Structure

- `components/`: Reusable UI components (RoomCard, BookingModal, GeminiChat).
- `services/`: Logic for API interactions and local data management.
- `constants.ts`: Mock data and static application configuration.
- `types.ts`: Global TypeScript interfaces and enums.
- `App.tsx`: Main application routing and layout logic.

## 📄 License

This project is licensed under the MIT License - see the LICENSE file for details.

## 🤝 Contributing

Contributions are welcome! Please feel free to submit a Pull Request.
