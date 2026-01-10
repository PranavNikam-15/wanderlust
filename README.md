# 🌍 Wanderlust - Airbnb Clone

Wanderlust is a full-stack web application that allows users to create, browse, and manage vacation rentals, similar to Airbnb. Users can create listings, edit or delete their own listings, and give or remove reviews for listings. The application also includes interactive maps to display listing locations.  

---

## 🌐 Live Demo

[![Live Demo](https://img.shields.io/badge/Visit-Live%20Demo-blue)](https://wanderlust-weu4.onrender.com)


## Features -

### User Features:
- **Create Listings** – logged-in users can add new listings with images and location
- **Edit/Delete Listings** – users can edit or delete their own listings
- **Reviews** – users can add or delete reviews for listings
- **Interactive Maps** – view listings on a map using Geoapify

### Admin/Owner Features:
- Only listing owners can edit or delete their listings
- Only review authors can delete their reviews

---

## 🛠️ Tech Stack

- **Backend:** Node.js, Express.js  
- **Authentication:** Passport.js  
- **Database:** MongoDB 
- **Frontend:** EJS templating, Bootstrap  
- **Image Storage:** Cloudinary  
- **Map Integration:** Geoapify 

---

## Screenshots

**Home Page**  
<img src="screenshots/homepage.png" alt="Homepage" width="600">  

**Listings**  
<img src="screenshots/listing.png" alt="Listing Page" width="600">

**Map View**  
<img src="screenshots/map_view.png" alt="Map View" width="600">

---

## 🚀 Installation & Setup

1. **Clone the repository**
```bash
git clone https://github.com/pranavnikam-15/wanderlust.git
cd wanderlust 
```

2. **Install dependencies**
```bash
npm install
```

3. **Setup Environment Variables**
```bash
SECRET=<Your session secret key>
CLOUD_NAME=<Your Cloudinary Cloud Name>
CLOUD_API_KEY=<Your Cloudinary API Key>
CLOUD_API_SECRET=<Your Cloudinary API Secret>
MAP_TOKEN=<Your Geoapify API Key>
ATLASDB_URL=<Your MongoDB Atlas connection string>
PORT=8080
```

4. **Run the project**
```bash
node app.js
```

5. **Open in browser**
```bash
http://localhost:8080
```

---

### 🤝 Contributing

Contributions are welcome! Please open an issue or submit a pull request for improvements.

---

## 📜 License

This project is licensed under the [MIT License](LICENSE).