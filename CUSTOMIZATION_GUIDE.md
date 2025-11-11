# Farm Houses Website - Customization Guide

This guide shows exactly where to make changes for your farm house website.

## Quick Navigation

### 1. Farm House Images
**File:** `src/types/farmhouse.ts`

Update the `images` array for each farm house. The **first image** in the array shows on the card.

```javascript
'Nature': {
  images: [
    'https://your-image-url-1.jpg',  // ← Shows on card
    'https://your-image-url-2.jpg',
    // ... more images
  ]
}
```

---

### 2. Farm House Videos
**File:** `src/types/farmhouse.ts`

Update the `videos` array with Vimeo or YouTube embed URLs.

```javascript
'Nature': {
  videos: [
    'https://player.vimeo.com/video/XXXXX',
    // ... more videos
  ]
}
```

---

### 3. Google Maps Location
**File:** `src/types/farmhouse.ts`

Update the `mapUrl` property with your Google Maps location URL.

```javascript
'Nature': {
  mapUrl: 'https://maps.app.goo.gl/YOUR_LOCATION_URL'
}
```

---

### 4. WhatsApp Phone Number
**File:** `src/components/DateRangeBookingModal.tsx` (Line 7)

```javascript
const WHATSAPP_PHONE = '7981634286'; // ← CHANGE THIS
```

Also update in:
- `src/components/Navbar.tsx` (Line 27)

---

### 5. Homepage Hero Background Image
**File:** `src/pages/HomePage.tsx` (Line 40)

```javascript
{/* HOMEPAGE BACKGROUND IMAGE URL: Replace the image URL below */}
<img
  src="https://images.pexels.com/photos/1732414/pexels-photo-1732414.jpeg"
  // ↑ CHANGE THIS URL
/>
```

---

### 6. Farm Pricing
**File:** `src/types/farmhouse.ts`

Update the `price` property for weekday pricing (Weekend = Weekday × 2).

```javascript
'Nature': {
  price: 5000, // ← Weekday price (Weekend will be ₹10000)
}
```

---

### 7. Instagram Links
**File:** `src/types/farmhouse.ts`

Update the `instagram` property for each farm house.

```javascript
'Nature': {
  instagram: 'https://www.instagram.com/your-farm-handle'
}
```

---

## Farm House Data Structure

```javascript
'FarmName': {
  id: 'farm-id',
  name: 'Farm Name',
  instagram: 'https://www.instagram.com/handle',
  mapUrl: 'https://maps.app.goo.gl/url',
  images: ['url1', 'url2', ...],      // 7 images total
  videos: ['vimeo-url1', ...],        // 3 videos total
  description: 'Farm description',
  amenities: ['Pool', 'WiFi', ...],
  price: 5000,                        // Weekday price
  phone: '7981634286'
}
```

---

## Customization Checklist

- [ ] Replace all farm house images (7 per farm)
- [ ] Update farm videos (3 per farm)
- [ ] Update Google Maps URLs
- [ ] Update WhatsApp phone numbers
- [ ] Update pricing for each farm
- [ ] Update Instagram links
- [ ] Change homepage hero image
- [ ] Update farm descriptions and amenities

---

## File Locations Quick Reference

| Element | File | Line |
|---------|------|------|
| Farm Images | `src/types/farmhouse.ts` | Various |
| Farm Videos | `src/types/farmhouse.ts` | Various |
| Google Maps | `src/types/farmhouse.ts` | Various |
| WhatsApp Phone | `src/components/DateRangeBookingModal.tsx` | 7 |
| Navbar Phone | `src/components/Navbar.tsx` | 27 |
| Hero Image | `src/pages/HomePage.tsx` | 40 |
| Pricing | `src/types/farmhouse.ts` | Various |
| Instagram | `src/types/farmhouse.ts` | Various |

---

## Support Files

- **Main Data:** `src/types/farmhouse.ts` - All farm house data
- **Booking:** `src/components/DateRangeBookingModal.tsx` - Booking form with date range
- **Detail Page:** `src/pages/FarmHouseDetail.tsx` - Farm details & pricing display
- **Cards:** `src/components/FarmHouseCard.tsx` - Farm card preview
- **Homepage:** `src/pages/HomePage.tsx` - Homepage with hero image
- **Navigation:** `src/components/Navbar.tsx` - Top navigation bar
- **Footer:** `src/components/Footer.tsx` - Footer with Instagram links

---

## Important Notes

1. **Image Format:** Use HTTPS URLs for all images
2. **Vimeo Videos:** Make sure videos are embeddable
3. **Pricing:** Weekday price only (Weekend auto-calculated as 2x)
4. **Phone:** Always use 10-digit Indian phone numbers (without +91)
5. **Responsive:** Website is fully responsive on mobile and desktop

---

**Last Updated:** 2025
