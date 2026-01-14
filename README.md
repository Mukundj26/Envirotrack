# EnviroTrack

EnviroTrack is a web application that provides real-time environmental monitoring and AI-powered health advice. It's built with Next.js and leverages modern web technologies to deliver a responsive and informative user experience.

## Features

- **Live Dashboard:** Get up-to-the-minute readings of key environmental metrics.
- **Real-time Data:** View live updates for Air Quality Index (AQI), temperature, humidity, and moisture.
- **AI-Powered Advice:** The "Precaution Advisor" uses Genkit to generate health recommendations based on current environmental conditions.
- **Data Visualization:** A responsive line chart displays trends for humidity and moisture over time.
- **Historical Data:** A scrollable table logs recent sensor readings with timestamps.
- **Dynamic UI:** Cards and components update their appearance based on the data (e.g., AQI card changes color based on the air quality level).
- **Modern Tech Stack:** Built with the latest web development tools for a high-quality, performant application.

## Tech Stack

- **Framework:** [Next.js](https://nextjs.org/) (App Router)
- **Language:** [TypeScript](https://www.typescriptlang.org/)
- **UI:** [React](https://react.dev/)
- **Styling:** [Tailwind CSS](https://tailwindcss.com/)
- **AI/Generative:** [Genkit](https://firebase.google.com/docs/genkit)
- **UI Components:** [ShadCN UI](https://ui.shadcn.com/)
- **Charts:** [Recharts](https://recharts.org/)
- **Icons:** [Lucide React](https://lucide.dev/guide/packages/lucide-react)

## Getting Started

Follow these instructions to set up and run the project on your local machine.

### Prerequisites

- [Node.js](https://nodejs.org/) (version 20 or later recommended)
- [npm](https://www.npmjs.com/) (usually comes with Node.js)

### Installation

1.  Clone the repository to your local machine.
2.  Navigate to the project directory:
    ```bash
    cd your-project-directory
    ```
3.  Install the necessary dependencies:
    ```bash
    npm install
    ```

### Running the Development Server

To start the app in development mode, run the following command:

```bash
npm run dev
```

This will start the Next.js development server, typically on [http://localhost:9002](http://localhost:9002). Open this URL in your web browser to see the application.

## Project Structure

Here's a brief overview of the key directories in this project:

- **/src/app/**: Contains the core application logic, pages, and routes for the Next.js App Router.
- **/src/components/**: Holds all the React components used throughout the application, including UI components from ShadCN and custom-built components.
- **/src/ai/**: This directory contains the Genkit flows and configuration for the AI-powered features, like the Precaution Advisor.
- **/src/lib/**: Includes utility functions, type definitions, and mock data.
- **/public/**: For static assets like images and fonts.
- **tailwind.config.ts**: The configuration file for Tailwind CSS, where the design system and theme are defined.
- **next.config.ts**: The configuration file for Next.js.
