# EnviroTrack

EnviroTrack is a web application that provides real-time environmental monitoring and AI-powered health advice. It's built with Next.js and leverages modern web technologies to deliver a responsive, data-rich, and intelligent user experience.

## Features

- **Live Dashboard:** Get up-to-the-minute readings of key environmental metrics.
- **Real-time Data Simulation:** View live updates for Air Quality Index (AQI), temperature, humidity, and moisture.
- **AI-Powered Precaution Advisor:** Generates personalized health recommendations based on live environmental conditions and the user's health profile (age, health conditions, activity level).
- **AI-Powered Predictive Alerts:** Analyzes recent data trends to predict environmental risks for the next 6-12 hours, including a predicted temperature.
- **AI-Powered Daily Action Plan:** Creates a customized daily schedule with the best times to be outdoors and a practical checklist of environmental precautions.
- **AI-Powered Score Explanation:** Provides a simple, non-technical explanation for the current "Environmental Health Score," detailing the key factors and offering a helpful tip.
- **Data Visualization:** A responsive line chart displays trends for humidity and moisture over time.
- **Historical Data Log:** A scrollable table logs recent sensor readings with timestamps.
- **Dynamic & Modern UI:** Built with ShadCN UI components and Tailwind CSS for a professional, responsive, and aesthetically pleasing interface. Cards and components update their appearance based on the data (e.g., AQI card changes color based on air quality).

## Architecture Overview

EnviroTrack is built on a modern, server-centric architecture using Next.js. This architecture separates the presentation layer from the AI and business logic, ensuring a scalable and maintainable application.

```
/---------------------\      /----------------------\      /---------------------\
|    Frontend (UI)    |      |                      |      |      AI Backend     |
| (Next.js / React)   |----->| Server Actions       |----->| (Genkit / Gemini)   |
| src/components/*    |      | (src/app/actions.ts) |      | src/ai/flows/*      |
\---------------------/      \----------------------/      \---------------------/
        ^                                                            |
        |                                                            |
        +-----------------------(Returns JSON)-----------------------+
```

### 1. Frontend (Next.js & React)

-   **Location:** `src/app/page.tsx`, `src/components/**`
-   **Description:** The user interface is built with **React** and the **Next.js App Router**. The main dashboard (`page.tsx`) assembles various data visualization components (e.g., `AqiCard`, `HealthScoreCard`) from the `src/components` directory.
-   **State Management:** Client-side state (like the current sensor data and user profile) is managed locally within React components using hooks like `useState` and `useEffect`.
-   **Styling:** The UI is styled with **Tailwind CSS** and uses pre-built, accessible components from **ShadCN UI**. The theme and color palette are defined in `src/app/globals.css`.

### 2. Server Actions (The Bridge)

-   **Location:** `src/app/actions.ts`
-   **Description:** Server Actions are the crucial link between the frontend and the AI backend. These are asynchronous functions marked with `'use server'` that run exclusively on the server.
-   **Role:** When a UI component needs an AI-generated insight (e.g., when the "Refresh Advice" button is clicked), it calls a Server Action. This action is responsible for preparing the necessary data (like calculating data trends or formatting the user profile) and then calling the appropriate AI flow.

### 3. AI Backend (Genkit & Google Gemini)

-   **Location:** `src/ai/flows/**`, `src/ai/genkit.ts`
-   **Description:** This is the application's "brain." It's powered by **Genkit**, an open-source framework for building AI applications.
-   **Flows:** Each distinct AI capability (Precaution Advisor, Predictive Alerts, etc.) is defined in its own "flow" file within `src/ai/flows/`. A flow defines the AI's prompt, its expected input (using Zod schemas), and its expected JSON output format.
-   **Model:** Genkit is configured in `src/ai/genkit.ts` to use **Google's Gemini** model via the `@genkit-ai/googleai` plugin to process the prompts and generate intelligent, structured responses.

### Data Flow Example (Precaution Advisor)

1.  **Data Update:** The `page.tsx` component simulates a live data update.
2.  **UI Trigger:** The `PrecautionAdvisorCard` component detects the data change and calls the `getPrecautions` Server Action from `src/app/actions.ts`.
3.  **Action Execution:** The `getPrecautions` action formats the user profile and current environmental data.
4.  **AI Invocation:** The action then calls the `precautionAdvisor` flow in `src/ai/flows/precaution-advisor.ts`.
5.  **AI Generation:** The `precautionAdvisor` flow sends the formatted data and a detailed prompt to the Gemini model. Gemini generates a response based on the instructions.
6.  **Response Return:** The AI's JSON response (`{ "summary": "...", "advice": [...] }`) is returned through the Server Action to the `PrecautionAdvisorCard` component.
7.  **UI Update:** The component updates its state with the new advice, and the user sees the new recommendations on their screen.

## Tech Stack

-   **Framework:** [Next.js](https://nextjs.org/) (App Router)
-   **Language:** [TypeScript](https://www.typescriptlang.org/)
-   **UI:** [React](https://react.dev/)
-   **Styling:** [Tailwind CSS](https://tailwindcss.com/)
-   **AI/Generative:** [Genkit](https://firebase.google.com/docs/genkit) with Google Gemini
-   **UI Components:** [ShadCN UI](https://ui.shadcn.com/)
-   **Charts:** [Recharts](https://recharts.org/)
-   **Icons:** [Lucide React](https://lucide.dev/guide/packages/lucide-react)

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
