# P-GRAFIT: A Classification Graph Visualization Platform for Medical Internet of Things Systems

**P-GRAFIT** is a tool developed within the Institutional Program for Scientific Initiation Scholarships (**PIBIC**) at the **Federal University of Ceará (UFC)**. The project focuses on transforming structured data into dynamic visual representations to facilitate the analysis of complex networks in healthcare environments.

![Next.js](https://img.shields.io/badge/Next.js-black?style=for-the-badge&logo=next.js&logoColor=white)
![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-%2338B2AC.svg?style=for-the-badge&logo=tailwind-css&logoColor=white)
![Python](https://img.shields.io/badge/python-3670A0?style=for-the-badge&logo=python&logoColor=ffdd54)
![Flask](https://img.shields.io/badge/flask-%23000.svg?style=for-the-badge&logo=flask&logoColor=white)

---

## 🎯 Project Purpose

The main motivation behind P-GRAFIT is to provide an intuitive interface for researchers and developers to explore data relationships within **Internet of Medical Things (IoMT)**. The workflow consists of:

* **Data Conversion:** A robust Python backend that transforms complex `XML` files into user-friendly `JSON` formats.
* **Scientific Analysis:** Application of Human-Computer Interaction (HCI) concepts to optimize the visual perception of graph structures.
* **IoMT Integration:** Visualizing classification data from medical sensors and systems to improve decision-making.

---

## 🛠️ Tech Stack

The project uses a decoupled architecture to ensure processing efficiency and a smooth user interface:

* **Frontend:** [Next.js](https://nextjs.org/) + [Tailwind CSS](https://tailwindcss.com/)
* **Backend:** [Python](https://www.python.org/) + [Flask](https://flask.palletsprojects.com/)
* **Data Processing:** Custom libraries for XML parsing and graph object structuring.

---

## 🚀 Getting Started

This repository is a simplified monorepo. To run the full application, you need to start both the conversion server (backend) and the interface (frontend).
If you already has a file in JSON, you don't need the start the backend to build your visualization.

### 1. Backend (Conversion Server)
The backend handles the file conversion logic.
* Navigate to: `cd backend`
* Follow the installation instructions in the [Backend README](./backend/README.md).
* Ensure the server is running on its default port (usually `5000`).

### 2. Frontend (Web Interface)
The UI consumes the data processed by the backend.
* Navigate to: `cd frontend`
* Install dependencies: `npm install` or `yarn`.
* Start the project: `npm run dev`.
* Access: [http://localhost:3000](http://localhost:3000).

---

## 📝 Research & Methodology

This software is an integral part of academic research on data visualization. The methodology focuses on the efficiency of graph representation to reduce cognitive load, serving as a supporting tool for the production of papers and studies in the field of Computer Science and Health Informatics.

---

## 🎓 Credits and Acknowledgments

Developed by:

* **Miguel Edson** – Developer & Researcher (UFC - Sobral Campus).
* **Advisor:** [Insert Advisor's Name Here]
* **Institution:** Federal University of Ceará (UFC).

---