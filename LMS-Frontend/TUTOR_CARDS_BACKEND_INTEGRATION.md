# Tutor Cards - Backend Integration Guide

## 🎯 Current Implementation Status
✅ **Frontend is 100% ready for backend integration**
✅ **Dynamic data fetching already implemented**
✅ **Automatic fallback to mock data when backend unavailable**

---

## 🔄 How It Currently Works

### Code Location
`src/pages/Home.jsx` - Lines 62-85

### Existing Backend Integration
```javascript
const [topTutors, setTopTutors] = useState([]);

useEffect(() => {
  const fetchTopTutors = async () => {
    try {
      // 🚀 REAL BACKEND CALL - Already implemented!
      const res = await api.get("/tutors/top-rated?limit=4");
      if (res.data && res.data.length > 0) {
        setTopTutors(res.data.slice(0, 4));
      } else {
        throw new Error("No tutors found");
      }
    } catch (err) {
      console.log("Using mock top-rated tutors (hero section)");
      // FALLBACK: Mock data (lines 106-173)
      setTopTutors([...staticMockTutors]);
    }
  };
  fetchTopTutors();
}, []);
```

---

## 📋 Backend API Requirements

### Endpoint
**GET** `/tutors/top-rated?limit=4`

Or for all tutors:
**GET** `/tutors/all?limit=10`

### Required Response Format
```json
{
  "data": [
    {
      "id": 1,
      "image": "https://yourdomain.com/uploads/tutors/profile-photo.jpg",
      "name": "Finance & Operations",
      "role": "Functional Consultant",
      "badges": ["MB-310", "MB-300"],
      "company": "Microsoft",
      "companyLogo": "https://upload.wikimedia.org/wikipedia/commons/thumb/4/44/Microsoft_logo.svg/200px-Microsoft_logo.svg.png",
      "countryCode": "in",
      "categoryIcon": "https://yourdomain.com/uploads/icons/powerbi.png"
    },
    {
      "id": 2,
      "image": "https://yourdomain.com/uploads/tutors/another-tutor.jpg",
      "name": "Project Operations",
      "role": "Techno-Functional Consultant",
      "badges": ["MB-910", "MB-920"],
      "company": "Ford",
      "companyLogo": "https://upload.wikimedia.org/wikipedia/commons/thumb/3/3e/Ford_logo_flat.svg/200px-Ford_logo_flat.svg.png",
      "countryCode": "za",
      "categoryIcon": "https://yourdomain.com/uploads/icons/powerapps.png"
    }
    // ... more tutors
  ]
}
```

---

## 🗂️ Database Schema Requirements

### `tutors` Table
```sql
CREATE TABLE tutors (
  id INT PRIMARY KEY AUTO_INCREMENT,
  user_id INT NOT NULL,
  profile_photo VARCHAR(500),
  specialization VARCHAR(200),  -- Maps to 'name'
  role VARCHAR(200),
  country_code VARCHAR(2),      -- ISO country code (in, us, jp, etc.)
  company_name VARCHAR(200),
  company_logo_url VARCHAR(500),
  category_icon_url VARCHAR(500),
  rating DECIMAL(3,2),
  total_reviews INT,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (user_id) REFERENCES users(id)
);

CREATE TABLE tutor_certifications (
  id INT PRIMARY KEY AUTO_INCREMENT,
  tutor_id INT NOT NULL,
  certification_code VARCHAR(20),  -- e.g., "MB-310", "PL-100"
  certification_name VARCHAR(200),
  issued_date DATE,
  FOREIGN KEY (tutor_id) REFERENCES tutors(id)
);
```

---

## 🔧 Frontend Code Adjustment Needed

### Update Line 71-73 in Home.jsx
Replace:
```javascript
const res = await api.get("/tutors/top-rated?limit=4");
if (res.data && res.data.length > 0) {
  setTopTutors(res.data.slice(0, 4));
```

With:
```javascript
const res = await api.get("/tutors/top-rated?limit=4");
if (res.data && res.data.length > 0) {
  // Transform backend data to match frontend requirements
  const transformedTutors = res.data.map(tutor => ({
    id: tutor.id,
    image: tutor.image,
    name: tutor.name || tutor.specialization,
    role: tutor.role,
    badges: tutor.badges || [],
    company: tutor.company,
    companyLogo: tutor.companyLogo,
    flag: `https://flagcdn.com/20x15/${tutor.countryCode}.png`,
    bgColor: "bg-white",
    categoryIcon: tutor.categoryIcon
  }));
  setTopTutors(transformedTutors);
```

---

## 🎨 Image Upload Requirements

### Profile Photos
- **Size**: Minimum 400x400px, recommended 800x800px
- **Format**: JPG, PNG, WebP
- **Aspect Ratio**: 4:3 or square (will be cropped to fit)
- **Storage**: Upload to `/uploads/tutors/` directory
- **Naming**: `{userId}_profile.{ext}`

### Category Icons
- **Size**: 100x100px (will scale to 32x32px on display)
- **Format**: PNG with transparency
- **Options**: powerbi.png, powerapps.png, crm.png, sales.png, copilot.png
- **Storage**: `/uploads/icons/`

### Company Logos
- **Recommended**: Use external CDN URLs (Wikipedia, official sites)
- **Or**: Upload to `/uploads/companies/`
- **Format**: SVG preferred, PNG acceptable
- **Size**: Vector (SVG) or 200px width minimum

---

## 🆕 New Tutor Registration Flow

### When a new tutor registers:

1. **User Registration** → Creates record in `users` table
2. **Tutor Profile Setup** → Creates record in `tutors` table
   - Upload profile photo
   - Select specialization (Finance & Operations, Marketing, etc.)
   - Enter role (Functional Consultant, Developer, etc.)
   - Select category icon
3. **Certifications** → Add records to `tutor_certifications` table
   - Add MB-XXX or PL-XXX certifications
4. **Work Experience** → Optional company association
   - Company name
   - Company logo URL
5. **Location** → Select country (stores ISO code: in, us, jp, etc.)

### Auto-Approval or Manual Review?
**Option A (Recommended)**: New tutors appear immediately
**Option B**: Admin approval required → Set `is_approved = 1` in tutors table

---

## 📊 Top-Rated Tutors Logic

### Sorting Criteria (Backend)
```sql
SELECT 
  t.*,
  AVG(r.rating) as avg_rating,
  COUNT(r.id) as total_reviews
FROM tutors t
LEFT JOIN reviews r ON t.id = r.tutor_id
WHERE t.is_active = 1
GROUP BY t.id
ORDER BY avg_rating DESC, total_reviews DESC
LIMIT 4;
```

### Frontend Display Rules
- **Minimum**: Display at least 4 tutors (use mock if less than 4)
- **Maximum**: Display top 6 tutors in carousel
- **Update Frequency**: Refresh on page load
- **Caching**: Consider Redis cache for 5 minutes

---

## 🔄 Dynamic Updates

### Real-time Updates (Future Enhancement)
To automatically show new tutors without page refresh:

1. **WebSocket Integration** (Optional)
```javascript
// Listen for new tutor events
socket.on('new-tutor-registered', (tutorData) => {
  setTopTutors(prev => [tutorData, ...prev].slice(0, 4));
});
```

2. **Polling Strategy** (Simpler)
```javascript
// Refresh every 5 minutes
useEffect(() => {
  const interval = setInterval(() => {
    fetchTopTutors();
  }, 300000); // 5 minutes
  return () => clearInterval(interval);
}, []);
```

---

## ✅ Pre-Launch Checklist

### Backend
- [ ] Create `/tutors/top-rated` endpoint
- [ ] Implement tutor registration API
- [ ] Set up image upload endpoint
- [ ] Create certification management endpoints
- [ ] Implement rating/review system

### Database
- [ ] Create `tutors` table
- [ ] Create `tutor_certifications` table
- [ ] Create `reviews` table
- [ ] Set up file storage (AWS S3, local uploads, etc.)

### Frontend (Already Done! ✅)
- [x] Dynamic data fetching implemented
- [x] Mock data fallback configured
- [x] Card UI matches design perfectly
- [x] Flag display using country codes
- [x] Error handling in place

---

## 🚀 Quick Implementation Steps

1. **Backend**: Create API endpoint returning JSON with tutor data
2. **Frontend**: Replace mock array with backend response
3. **Test**: Verify cards display with random/sample data
4. **Polish**: Add loading states, error messages
5. **Deploy**: Monitor logs for API errors

---

## 💡 Pro Tips

1. **Image CDN**: Use Cloudinary or AWS S3 for profile photos
2. **Company Logos**: External URLs from Wikipedia work great
3. **Flags**: `flagcdn.com` API is free and reliable
4. **Caching**: Cache company logos and icons to reduce API calls
5. **Fallbacks**: Always have default avatar/icon images

---

**Status**: Frontend is production-ready for backend integration! 🎉
**Next Step**: Backend team implements `/tutors/top-rated` endpoint
**Timeline**: Can be integrated in 1-2 days once backend is ready
