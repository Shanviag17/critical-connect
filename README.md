# 🚨 Critical Connect

## Transforming Emergency Response Through Technology

Critical Connect is a disaster response and coordination platform designed to help communities, rescue teams, and emergency administrators respond faster and more effectively during critical situations.

During disasters, delayed communication, fragmented information, and inefficient resource allocation can significantly impact rescue efforts. Critical Connect addresses these challenges by providing a centralized platform where incidents can be reported in real time, rescue teams can coordinate operations efficiently, and administrators can make faster, data-driven decisions.

The platform brings together all key stakeholders involved in emergency management. Citizens can instantly report incidents and request assistance, rescue teams can monitor and manage ongoing missions, and administrators gain complete visibility into reports, resource deployment, and mission status through dedicated dashboards.

Built with scalability and real-world usability in mind, Critical Connect combines modern web technologies with real-time data synchronization to create an intuitive, responsive, and impactful emergency management system.

---

## ✨ Key Features

### 👥 Citizen Portal
- Report disasters and emergencies in real time
- Submit location and incident details
- Request immediate assistance
- Track report status

### 🚑 Rescue Operations Dashboard
- View and manage active missions
- Monitor rescue operations
- Coordinate field teams
- Track mission progress

### 🛡️ Admin Command Center
- Monitor incoming disaster reports
- Assign rescue teams dynamically
- Manage emergency resources
- Analyze disaster trends and statistics

### 📊 Analytics & Monitoring
- Real-time disaster insights
- Severity-based prioritization
- Interactive dashboards
- Data visualization and reporting

---

## 🛠️ Technology Stack

- React.js
- Vite
- Tailwind CSS
- Firebase Authentication
- Firestore Database
- React Router
- Leaflet Maps
- Recharts

---

## 🔐 Firebase Setup

### User roles

Every account needs a profile document in Firestore at `users/{uid}` with a `role` field set to `admin`, `rescue` or `public`. The uid is listed in Firebase Console → Authentication.

An account without a profile can sign in but cannot open any dashboard. The login page shows the uid that needs a profile. Only admins can create or change profiles, so create the first admin's profile in Firebase Console → Firestore Database (console edits are not subject to security rules).

### Security rules

Firestore access is defined in [`firestore.rules`](firestore.rules). Deploy them after cloning, and again whenever they change:

```bash
npm install -g firebase-tools
firebase login
firebase deploy --only firestore:rules
```

Alternatively, paste the file into Firebase Console → Firestore Database → Rules and click Publish.

---

## 🎯 Project Impact

Critical Connect was built to address one of the biggest challenges during disasters: delayed communication and inefficient coordination.

By enabling real-time incident reporting, centralized monitoring, and structured rescue team management, the platform improves situational awareness and supports faster decision-making during emergencies.

This project demonstrates the practical application of modern web development, real-time databases, authentication systems, interactive mapping, analytics, and role-based access control in solving a meaningful real-world problem.

---

## 🚀 Future Enhancements

- AI-Based Severity Prediction
- Weather Intelligence Integration
- SMS & Email Emergency Alerts
- Resource Optimization Engine
- Live Emergency Notification System

---

## 👩‍💻 Developer

**Shanvi Agrawal**  
B.Tech Computer Science & Engineering (AI/ML)  
Passionate about building technology-driven solutions that solve real-world problems and create meaningful impact.