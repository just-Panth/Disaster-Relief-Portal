# Disaster-Relief-Portal
The Disaster Relief  Portal is a full-stack, DBMS, role-based web application designed to centralize and streamline emergency response operations. The system digitizes the coordination between administrators, volunteers, and relief camps to ensure efficient resource allocation and real-time tracking of disaster situations.

---

# Disaster Relief & Analysis Portal

[![Tech Stack](https://img.shields.io/badge/Stack-Full--Stack-blue)](#technology-stack)

A robust, database-driven platform designed to modernize disaster management and relief operations. This application provides a centralized interface for coordinating resources, volunteers, and relief camps during natural or man-made emergencies.

---

## 📌 Project Overview

Effective disaster response requires timely coordination and accurate information flow. This portal solves the problem of fragmented data storage by providing a role-based system where stakeholders can access and manage real-time emergency data. The system ensures data integrity and consistency through strict relational constraints and normalized database design.

---

## ✨ Key Features

- **Role-Based Access Control (RBAC):** Customized dashboards for Administrators, Volunteers/Relief Camps, and general Users.
- **Disaster Monitoring:** Centralized tracking of disaster events, including location, severity, and current status.
- **Relief Camp Management:** Tools to manage camp capacity, occupancy, and geographic assignments.
- **Resource Tracking:** Real-time inventory management for food, medical kits, and essential equipment.
- **Volunteer Coordination:** Registration and skill-based assignment of personnel to specific relief camps.
- **Allocation Workflow:** A structured request-and-approval system for resource distribution, ensuring accountability.
- **Concurrency & Integrity:** Implementation of database transactions and locking mechanisms to prevent data conflicts during high-traffic emergency scenarios.

---

## 🛠 Technology Stack

- **Frontend:** React with Vite (TypeScript)
- **Backend:** Node.js 
- **Database:** PostgreSQL 
- **Development Tools:** VS Code, pgAdmin

---

## 📊 Database Architecture

The core of the system is a highly normalized relational schema (3NF) designed for performance and reliability. Key entities include:

- **Disasters:** Tracks active and recovered events.
- **Relief Camps:** Manages camp logistics and capacity limits.
- **Resources:** Tracks total vs. available quantities of supplies.
- **Volunteers:** Stores personnel details and camp assignments.
- **Requests & Allocations:** Manages the lifecycle of resource distribution.

---

## 🚀 Getting Started

### Prerequisites
- Node.js (v18+)
- PostgreSQL (v15+)
- npm or pnpm

