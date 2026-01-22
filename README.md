# Codveda Internship Project

This repository contains the completed tasks for the Codveda Internship, organized by difficulty levels.

## Directory Structure

### Level 1: Basic Web Development
- **Task 1: Landing Page** - A responsive landing page with a hero section and feature grid.
- **Task 2: Interactive Form** - A registration form with JavaScript validation.
- **Task 3: Counter App** - A simple JavaScript counter with increment/decrement functionality.

### Level 2: Intermediate Concepts
- **Task 1: SPA (Single Page Application)** - A multi-view application using pure JavaScript for routing.
- **Task 2: API Integration** - Fetches and displays data from a public API.
- **Task 3: CSS Framework UI** - A UI implementation using Tailwind CSS (simulated/custom).

### Level 3: Advanced & Django
This level features Django-based projects. Each task is a self-contained Django project.

#### Task 1: Component Library
A Django project showcasing a custom design system with reusable components (buttons, cards, inputs).
- **Location**: `Level_3/Task_1_Component_Library/`
- **Project Structure**: `library_project` (Project), `core` (App)

#### Task 2: Performance Optimization
A Django project demonstrating performance techniques like lazy loading and resource preloading.
- **Location**: `Level_3/Task_2_Performance_Optimization/`
- **Project Structure**: `performance_project` (Project), `core` (App)

#### Task 3: Advanced Animations
A Django project featuring immersive GSAP animations (scroll triggers, pinning, parallax).
- **Location**: `Level_3/Task_3_Advanced_Animations/`
- **Project Structure**: `animation_project` (Project), `core` (App)

---

## Setup Instructions (Level 3 Django Projects)

Each Level 3 task has its own virtual environment and dependency set. Follow these steps to run any of them:

1.  **Navigate to the task directory:**
    ```bash
    cd Level_3/Task_1_Component_Library  # or Task_2..., Task_3...
    ```

2.  **Create and Activate Virtual Environment:**
    ```bash
    python3 -m venv venv
    source venv/bin/activate  # On Windows: venv\Scripts\activate
    ```

3.  **Install Dependencies:**
    ```bash
    pip install django
    ```

4.  **Run Migrations:**
    ```bash
    python manage.py migrate
    ```

5.  **Start the Server:**
    ```bash
    python manage.py runserver
    ```

6.  Open your browser at `http://127.0.0.1:8000`.
