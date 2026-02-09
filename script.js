document.addEventListener('DOMContentLoaded', () => {
    const venueList = document.getElementById('venue-list');
    const filterBtns = document.querySelectorAll('.filter-btn');
    let currentFilter = 'all';

    const venues = [
        { "name": "Flex", "type": "Club", "rating": 4.5, "reviews": 3200, "address": "Augartenbrücke 1, 1010 Wien", "hours": "Mo-So: 22:00 - 06:00" },
        { "name": "Grelle Forelle", "type": "Club", "rating": 4.4, "reviews": 1500, "address": "Spittelauer Lände 12, 1090 Wien", "hours": "Fr-Sa: 23:00 - 06:00" },
        { "name": "Pratersauna", "type": "Club", "rating": 4.2, "reviews": 1800, "address": "Waldsteingartenstraße 135, 1020 Wien", "hours": "Fr-Sa: 23:00 - 06:00" },
        { "name": "Volksgarten", "type": "Club", "rating": 4.3, "reviews": 2500, "address": "Burgring, 1010 Wien", "hours": "Do-Sa: 23:00 - 06:00" },
        { "name": "O - der Klub", "type": "Club", "rating": 4.1, "reviews": 1200, "address": "Opernring 11, 1010 Wien", "hours": "Fr-Sa: 23:00 - 06:00" },
        { "name": "U4", "type": "Club", "rating": 3.9, "reviews": 3500, "address": "Schönbrunner Str. 222-228, 1120 Wien", "hours": "Do-Sa: 22:00 - 05:00" },
        { "name": "Sass Music Club", "type": "Club", "rating": 4.4, "reviews": 600, "address": "Karlsplatz 1, 1010 Wien", "hours": "Fr-Sa: 23:00 - 06:00" },
        { "name": "Fluc + Fluc Wanne", "type": "Club", "rating": 4.0, "reviews": 1900, "address": "Praterstern 5, 1020 Wien", "hours": "Mo-So: 20:00 - 04:00" },
        { "name": "Werk", "type": "Club", "rating": 4.3, "reviews": 500, "address": "Spittelauer Lände 12, 1090 Wien", "hours": "Fr-Sa: 23:00 - 06:00" },
        { "name": "Celeste", "type": "Club", "rating": 4.5, "reviews": 700, "address": "Hamburgerstr. 18, 1050 Wien", "hours": "Di-Sa: 20:00 - 04:00" },
        { "name": "Vie i Pee", "type": "Club", "rating": 4.0, "reviews": 1400, "address": "Waldsteingartenstraße 135, 1020 Wien", "hours": "Fr-Sa: 23:00 - 06:00" },
        { "name": "Praterdome", "type": "Club", "rating": 3.8, "reviews": 4000, "address": "Riesenradplatz 7, 1020 Wien", "hours": "Fr-Sa: 22:00 - 06:00" },
        { "name": "Platzhirsch", "type": "Club", "rating": 3.7, "reviews": 1100, "address": "Opernring 11, 1010 Wien", "hours": "Fr-Sa: 22:00 - 06:00" },
        { "name": "Inc.", "type": "Club", "rating": 4.6, "reviews": 300, "address": "Schwarzenbergplatz 7, 1030 Wien", "hours": "Fr-Sa: 23:00 - 06:00" },
        { "name": "Horst", "type": "Club", "rating": 4.2, "reviews": 900, "address": "Rotgasse 9, 1010 Wien", "hours": "Fr-Sa: 23:00 - 06:00" },
        { "name": "The Loft", "type": "Club", "rating": 4.4, "reviews": 1300, "address": "Lerchenfelder Gürtel 37, 1160 Wien", "hours": "Fr-Sa: 22:00 - 06:00" },
        { "name": "Viper Room", "type": "Club", "rating": 4.5, "reviews": 800, "address": "Landstraßer Hauptstraße 38, 1030 Wien", "hours": "Fr-Sa: 22:00 - 05:00" },
        { "name": "Chelsea", "type": "Club", "rating": 4.3, "reviews": 1600, "address": "Lerchenfelder Gürtel 29-30, 1080 Wien", "hours": "Mo-So: 18:00 - 04:00" },
        { "name": "B72", "type": "Club", "rating": 4.2, "reviews": 1100, "address": "Hernalser Gürtel 72-73, 1080 Wien", "hours": "Mo-So: 20:00 - 04:00" },
        { "name": "Rhiz", "type": "Club", "rating": 4.3, "reviews": 650, "address": "U-Bahnbogen 37, 1080 Wien", "hours": "Mo-So: 20:00 - 04:00" },
        { "name": "Donau", "type": "Club", "rating": 4.5, "reviews": 900, "address": "Karl-Schweighofer-Gasse 10, 1070 Wien", "hours": "Mo-So: 20:00 - 04:00" },
        { "name": "Camera Club", "type": "Club", "rating": 3.9, "reviews": 750, "address": "Neubaugasse 2, 1070 Wien", "hours": "Di-Sa: 21:00 - 04:00" },
        { "name": "Titanic", "type": "Club", "rating": 3.8, "reviews": 600, "address": "Theobaldgasse 11, 1060 Wien", "hours": "Fr-Sa: 22:00 - 05:00" },
        { "name": "Cabaret Fledermaus", "type": "Club", "rating": 4.4, "reviews": 1200, "address": "Spiegelgasse 2, 1010 Wien", "hours": "Mo-So: 21:00 - 04:00" },
        { "name": "Club U", "type": "Club", "rating": 4.1, "reviews": 500, "address": "Karlsplatz, 1010 Wien", "hours": "Do-Sa: 22:00 - 05:00" },
        { "name": "Dual", "type": "Club", "rating": 4.8, "reviews": 150, "address": "Burggasse 70, 1070 Wien", "hours": "Mi-Sa: 20:00 - 02:00" },
        { "name": "Goodman", "type": "Club", "rating": 4.0, "reviews": 400, "address": "Rechte Wienzeile 23, 1040 Wien", "hours": "Mo-Sa: 04:00 - 10:00" },
        { "name": "Loco Bar", "type": "Club", "rating": 3.5, "reviews": 2200, "address": "Währinger Gürtel 172-174, 1090 Wien", "hours": "Mo-So: 19:00 - 04:00" },
        { "name": "Ride Club", "type": "Club", "rating": 3.6, "reviews": 850, "address": "Währinger Gürtel 175, 1090 Wien", "hours": "Mi-Sa: 22:00 - 05:00" },
        { "name": "Säulenhalle", "type": "Club", "rating": 4.0, "reviews": 700, "address": "Heldenplatz, 1010 Wien", "hours": "Fr-Sa: 23:00 - 06:00" },
        { "name": "Schwarzenberg", "type": "Club", "rating": 3.9, "reviews": 600, "address": "Schwarzenbergplatz 7, 1030 Wien", "hours": "Di-Sa: 22:00 - 06:00" },
        { "name": "Scotch Club", "type": "Club", "rating": 3.7, "reviews": 450, "address": "Parkring 10, 1010 Wien", "hours": "Mo-So: 23:00 - 05:00" },
        { "name": "Volksgarten Pavillon", "type": "Club", "rating": 4.3, "reviews": 1100, "address": "Burgring 1, 1010 Wien", "hours": "Mo-So: 18:00 - 04:00" },
        { "name": "Utopia", "type": "Club", "rating": 4.1, "reviews": 300, "address": "Ruckergasse 30-32, 1120 Wien", "hours": "Sa: 22:00 - 06:00" },
        { "name": "Exil", "type": "Club", "rating": 4.0, "reviews": 250, "address": "Marktstraße 13, 2331 Vösendorf", "hours": "Fr-Sa: 22:00 - 05:00" },
        { "name": "Bollwerk", "type": "Club", "rating": 3.6, "reviews": 1500, "address": "Wagramer Str. 79, 1220 Wien", "hours": "Fr-Sa: 22:00 - 06:00" },
        { "name": "Club 1010", "type": "Club", "rating": 4.2, "reviews": 200, "address": "Jasomirgottstraße 3, 1010 Wien", "hours": "Di-Sa: 21:00 - 04:00" },
        { "name": "Why Not", "type": "Club", "rating": 4.1, "reviews": 800, "address": "Tiefer Graben 22, 1010 Wien", "hours": "Fr-Sa: 23:00 - 05:00" },
        { "name": "Ken Club", "type": "Club", "rating": 3.8, "reviews": 300, "address": "Laudongasse 25, 1080 Wien", "hours": "Sa: 23:00 - 05:00" },
        { "name": "Cafe Leopold", "type": "Club", "rating": 4.0, "reviews": 1400, "address": "Museumsplatz 1, 1070 Wien", "hours": "Mo-So: 16:00 - 02:00" },
        { "name": "Mon Ami", "type": "Club", "rating": 4.3, "reviews": 550, "address": "Theobaldgasse 9, 1060 Wien", "hours": "Mi-Sa: 19:00 - 04:00" },
        { "name": "Elektro Gönner", "type": "Club", "rating": 4.4, "reviews": 850, "address": "Mariahilfer Str. 101, 1060 Wien", "hours": "Di-Sa: 19:00 - 02:00" },
        { "name": "Heile Welt", "type": "Club", "rating": 4.5, "reviews": 200, "address": "Köllnerhofgasse 4, 1010 Wien", "hours": "Mo-Sa: 20:00 - 04:00" },
        { "name": "Slo", "type": "Club", "rating": 4.7, "reviews": 100, "address": "Schottenfeldgasse 11, 1070 Wien", "hours": "Di-Sa: 18:00 - 01:00" },
        { "name": "Club Schwarzenberg", "type": "Club", "rating": 3.9, "reviews": 400, "address": "Schwarzenbergplatz 7, 1030 Wien", "hours": "Di-Sa: 23:00 - 06:00" },
        { "name": "Heart Club", "type": "Club", "rating": 3.8, "reviews": 600, "address": "Mariahilfer Str. 3, 1060 Wien", "hours": "Fr-Sa: 22:00 - 06:00" },
        { "name": "LvL7", "type": "Club", "rating": 4.0, "reviews": 150, "address": "Lerchenfelder Str. 35, 1070 Wien", "hours": "Do-Sa: 21:00 - 04:00" },
        { "name": "Opera Club", "type": "Club", "rating": 3.9, "reviews": 350, "address": "Mahlerstraße 11, 1010 Wien", "hours": "Do-Sa: 23:00 - 05:00" },
        { "name": "Aux Gazelles", "type": "Club", "rating": 4.1, "reviews": 900, "address": "Rahlgasse 5, 1060 Wien", "hours": "Di-Sa: 12:00 - 04:00" },
        { "name": "Brut", "type": "Club", "rating": 4.3, "reviews": 500, "address": "Karlsplatz 5, 1010 Wien", "hours": "Bei Events" },
        { "name": "Loos American Bar", "type": "Bar", "rating": 4.6, "reviews": 950, "address": "Kärntner Durchgang 10, 1010 Wien", "hours": "Mo-So: 12:00 - 04:00" },
        { "name": "Kleinod", "type": "Bar", "rating": 4.7, "reviews": 650, "address": "Singerstraße 7, 1010 Wien", "hours": "Mo-Sa: 15:30 - 02:00" },
        { "name": "Roberto American Bar", "type": "Bar", "rating": 4.8, "reviews": 800, "address": "Bauernmarkt 11-13, 1010 Wien", "hours": "Mo-So: 14:00 - 04:00" },
        { "name": "Dino's Apothecary Bar", "type": "Bar", "rating": 4.9, "reviews": 450, "address": "Salzgries 19, 1010 Wien", "hours": "Mo-Sa: 17:00 - 02:00" },
        { "name": "Hammond Bar", "type": "Bar", "rating": 4.8, "reviews": 600, "address": "Taborstraße 33, 1020 Wien", "hours": "Mo-Sa: 17:00 - 02:00" },
        { "name": "The Sign Old Fashioned Bar", "type": "Bar", "rating": 4.6, "reviews": 850, "address": "Liechtensteinstraße 104-106, 1090 Wien", "hours": "Di-Sa: 18:00 - 01:00" },
        { "name": "Tür 7", "type": "Bar", "rating": 4.8, "reviews": 550, "address": "Buchfeldgasse 7, 1080 Wien", "hours": "Mo-Sa: 19:00 - 02:00" },
        { "name": "Needle Vinyl Bar", "type": "Bar", "rating": 4.9, "reviews": 200, "address": "Färbergasse 8, 1010 Wien", "hours": "Mo-Sa: 08:00 - 02:00" },
        { "name": "Miranda Bar", "type": "Bar", "rating": 4.7, "reviews": 300, "address": "Esterházygasse 12, 1060 Wien", "hours": "Mo-Sa: 18:00 - 02:00" },
        { "name": "Das Loft", "type": "Bar", "rating": 4.4, "reviews": 4100, "address": "Praterstraße 1, 1020 Wien", "hours": "Mo-So: 09:00 - 02:00" },
        { "name": "Krypt.", "type": "Bar", "rating": 4.5, "reviews": 500, "address": "Wasagasse 17, 1090 Wien", "hours": "Di-Sa: 18:00 - 02:00" },
        { "name": "Bruder", "type": "Bar", "rating": 4.6, "reviews": 400, "address": "Windmühlgasse 20, 1060 Wien", "hours": "Di-Sa: 17:00 - 01:00" },
        { "name": "Puff - The Bar", "type": "Bar", "rating": 4.5, "reviews": 450, "address": "Girardigasse 10, 1060 Wien", "hours": "Di-Sa: 19:00 - 04:00" },
        { "name": "Nightfly's", "type": "Bar", "rating": 4.7, "reviews": 350, "address": "Dorotheergasse 14, 1010 Wien", "hours": "Mo-Sa: 19:00 - 04:00" },
        { "name": "First Floor", "type": "Bar", "rating": 4.4, "reviews": 700, "address": "Seitenstettengasse 5, 1010 Wien", "hours": "Mo-So: 19:00 - 04:00" },
        { "name": "Planter's Club", "type": "Bar", "rating": 4.5, "reviews": 600, "address": "Zelikagasse 4, 1010 Wien", "hours": "Mo-So: 17:00 - 04:00" },
        { "name": "Barfly's Club", "type": "Bar", "rating": 4.6, "reviews": 500, "address": "Esterházygasse 33, 1060 Wien", "hours": "Mo-So: 18:00 - 02:00" },
        { "name": "D-Bar", "type": "Bar", "rating": 4.8, "reviews": 300, "address": "Schubertring 5-7, 1010 Wien", "hours": "Mo-So: 16:00 - 01:00" },
        { "name": "26 East", "type": "Bar", "rating": 4.7, "reviews": 200, "address": "Schottenring 26, 1010 Wien", "hours": "Mo-Sa: 17:00 - 01:00" },
        { "name": "Fabios", "type": "Bar", "rating": 4.2, "reviews": 1000, "address": "Tuchlauben 4-6, 1010 Wien", "hours": "Mo-Sa: 09:00 - 01:30" },
        { "name": "Sky Bar", "type": "Bar", "rating": 4.1, "reviews": 1500, "address": "Kärntner Str. 19, 1010 Wien", "hours": "Mo-So: 11:30 - 01:00" },
        { "name": "Onyx Bar", "type": "Bar", "rating": 4.3, "reviews": 800, "address": "Stephansplatz 12, 1010 Wien", "hours": "Mo-So: 09:00 - 01:00" },
        { "name": "Blaue Bar", "type": "Bar", "rating": 4.5, "reviews": 400, "address": "Philharmoniker Str. 4, 1010 Wien", "hours": "Mo-So: 09:30 - 01:00" },
        { "name": "Campari Bar", "type": "Bar", "rating": 4.3, "reviews": 900, "address": "Seitzergasse 6, 1010 Wien", "hours": "Mo-Sa: 09:00 - 00:00" },
        { "name": "Cin Cin Buffet", "type": "Bar", "rating": 4.5, "reviews": 300, "address": "Schottenbastei 2, 1010 Wien", "hours": "Mo-Fr: 08:00 - 23:00" },
        { "name": "Truth & Dare", "type": "Bar", "rating": 4.7, "reviews": 250, "address": "Schönlaterngasse 4, 1010 Wien", "hours": "Di-Sa: 18:00 - 02:00" },
        { "name": "Luster", "type": "Bar", "rating": 4.4, "reviews": 500, "address": "Windmühlgasse 32, 1060 Wien", "hours": "Di-Sa: 17:00 - 02:00" },
        { "name": "1516 Brewing Company", "type": "Bar", "rating": 4.5, "reviews": 6000, "address": "Schwarzenbergstraße 2, 1010 Wien", "hours": "Mo-So: 11:00 - 02:00" },
        { "name": "The Bank Brasserie & Bar", "type": "Bar", "rating": 4.6, "reviews": 1200, "address": "Bognergasse 4, 1010 Wien", "hours": "Mo-So: 06:30 - 01:00" },
        { "name": "Lvdwig", "type": "Bar", "rating": 4.6, "reviews": 200, "address": "Kettenbrückengasse 23, 1050 Wien", "hours": "Di-Sa: 16:00 - 01:00" },
        { "name": "Moby Dick", "type": "Bar", "rating": 4.8, "reviews": 300, "address": "Neustiftgasse 26, 1070 Wien", "hours": "Di-Sa: 17:00 - 02:00" },
        { "name": "Die Parfümerie", "type": "Bar", "rating": 4.7, "reviews": 350, "address": "Neustiftgasse 84, 1070 Wien", "hours": "Di-Sa: 18:00 - 02:00" },
        { "name": "Agent Oscar", "type": "Bar", "rating": 4.6, "reviews": 400, "address": "Zollergasse 5, 1070 Wien", "hours": "Mo-Sa: 18:00 - 02:00" },
        { "name": "If Dogs Run Free", "type": "Bar", "rating": 4.4, "reviews": 600, "address": "Gumpendorfer Str. 10, 1060 Wien", "hours": "Mo-Sa: 18:00 - 02:00" },
        { "name": "Top Kino Bar", "type": "Bar", "rating": 4.5, "reviews": 900, "address": "Rahlgasse 1, 1060 Wien", "hours": "Mo-So: 16:00 - 01:00" },
        { "name": "Espresso", "type": "Bar", "rating": 4.4, "reviews": 800, "address": "Burggasse 57, 1070 Wien", "hours": "Mo-Sa: 08:00 - 01:00" },
        { "name": "Tanzcafé Jenseits", "type": "Bar", "rating": 4.5, "reviews": 500, "address": "Nelkengasse 3, 1060 Wien", "hours": "Di-Sa: 20:00 - 04:00" },
        { "name": "Moped", "type": "Bar", "rating": 4.3, "reviews": 200, "address": "Salmgasse 23, 1030 Wien", "hours": "Di-Sa: 17:00 - 02:00" },
        { "name": "Kruger's American Bar", "type": "Bar", "rating": 4.4, "reviews": 600, "address": "Krugerstraße 5, 1010 Wien", "hours": "Mo-Sa: 18:00 - 03:00" },
        { "name": "Aurora Rooftop Bar", "type": "Bar", "rating": 4.3, "reviews": 1400, "address": "Arsenalstraße 10, 1100 Wien", "hours": "Mo-So: 16:00 - 01:00" },
        { "name": "Botanical Garden", "type": "Bar", "rating": 4.6, "reviews": 300, "address": "Kolingasse 1, 1090 Wien", "hours": "Di-Sa: 17:00 - 01:00" },
        { "name": "Matiki", "type": "Bar", "rating": 4.7, "reviews": 400, "address": "Gardegasse 2, 1070 Wien", "hours": "Di-Sa: 18:00 - 02:00" },
        { "name": "Halbestadt", "type": "Bar", "rating": 4.5, "reviews": 300, "address": "Währinger Gürtel 144, 1090 Wien", "hours": "Mo-Sa: 19:00 - 04:00" },
        { "name": "Blaustern", "type": "Bar", "rating": 4.1, "reviews": 1000, "address": "Döblinger Gürtel 2, 1190 Wien", "hours": "Mo-So: 08:00 - 01:00" },
        { "name": "Cafe Korb", "type": "Bar", "rating": 4.0, "reviews": 2000, "address": "Brandstätte 9, 1010 Wien", "hours": "Mo-Sa: 08:00 - 00:00" },
        { "name": "Cafe Anno", "type": "Bar", "rating": 4.6, "reviews": 600, "address": "Lerchenfelder Str. 132, 1080 Wien", "hours": "Mo-So: 17:00 - 02:00" },
        { "name": "Gagarin", "type": "Bar", "rating": 4.4, "reviews": 550, "address": "Garnisongasse 24, 1090 Wien", "hours": "Mo-Sa: 10:00 - 01:00" },
        { "name": "Schlawiener", "type": "Bar", "rating": 4.3, "reviews": 200, "address": "Preßgasse 29, 1040 Wien", "hours": "Mo-Sa: 16:00 - 02:00" },
        { "name": "Naschmarkt Deli", "type": "Bar", "rating": 4.2, "reviews": 1500, "address": "Naschmarkt 421-436, 1060 Wien", "hours": "Mo-Sa: 07:00 - 00:00" },
        { "name": "Alt Wien", "type": "Bar", "rating": 4.3, "reviews": 1800, "address": "Bäckerstraße 9, 1010 Wien", "hours": "Mo-So: 10:00 - 02:00" }
    ];

    const sortVenues = (list) => {
        return list.sort((a, b) => {
            if (b.rating !== a.rating) {
                return b.rating - a.rating;
            }
            return b.reviews - a.reviews;
        });
    };

    const renderVenues = (filterType) => {
        venueList.innerHTML = '';

        // Filter
        let filteredVenues = venues;
        if (filterType !== 'all') {
            filteredVenues = venues.filter(v => v.type === filterType);
        }

        // Sort
        const sortedVenues = sortVenues([...filteredVenues]);

        // Render
        sortedVenues.forEach((venue, index) => {
            // Dynamic theme and image color
            let themeClass = '';
            let imageColor = '';

            if (venue.type === 'Club') {
                const neonColors = [
                    { class: 'theme-neon-1', hex: '00ffff' }, // Cyan
                    { class: 'theme-neon-2', hex: '00bfff' }, // Deep Sky Blue
                    { class: 'theme-neon-3', hex: '4169e1' }  // Royal Blue
                ];
                const theme = neonColors[index % neonColors.length];
                themeClass = theme.class;
                imageColor = theme.hex;
            } else {
                const pastelColors = [
                    { class: 'theme-pastel-1', hex: 'ffcc80' }, // Light Orange
                    { class: 'theme-pastel-2', hex: 'ffb347' }, // Pastel Orange
                    { class: 'theme-pastel-3', hex: 'ff8c42' }  // Dark Pastel Orange
                ];
                const theme = pastelColors[index % pastelColors.length];
                themeClass = theme.class;
                imageColor = theme.hex;
            }

            const card = document.createElement('div');
            card.className = `card ${themeClass}`;

            // Animation
            card.style.animationDelay = `${index * 0.03}s`;

            const stars = '★'.repeat(Math.round(venue.rating)) + '☆'.repeat(5 - Math.round(venue.rating));

            // Generate Google Maps Link
            const mapsUrl = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(venue.name + ' ' + venue.address)}`;

            // Dynamic image placeholder
            const imageUrl = `https://placehold.co/600x400/1a1a1a/${imageColor}?text=${encodeURIComponent(venue.name)}`;

            card.innerHTML = `
                <div class="rank-display">#${index + 1}</div>
                <img src="${imageUrl}" alt="${venue.name}" class="card-image" loading="lazy">
                <div class="card-content">
                    <div class="card-header">
                        <h2>${venue.name}</h2>
                        <span class="badge ${venue.type.toLowerCase()}">${venue.type}</span>
                    </div>
                    <div class="rating-container">
                        <span class="rating-value">${venue.rating}</span>
                        <span class="stars">${stars}</span>
                        <span class="review-count">(${venue.reviews} Google Reviews)</span>
                    </div>
                    <div class="info-row hours">
                        <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"></circle><polyline points="12 6 12 12 16 14"></polyline></svg>
                        ${venue.hours}
                    </div>
                    <div class="info-row address">
                        <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"></path><circle cx="12" cy="10" r="3"></circle></svg>
                        ${venue.address}
                    </div>
                    <a href="${mapsUrl}" target="_blank" class="maps-link">
                        <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polygon points="1 6 1 22 8 18 16 22 23 18 23 2 16 6 8 2 1 6"></polygon><line x1="8" y1="2" x2="8" y2="18"></line><line x1="16" y1="6" x2="16" y2="22"></line></svg>
                        Auf Google Maps ansehen
                    </a>
                </div>
            `;

            venueList.appendChild(card);
        });
    };

    renderVenues(currentFilter);

    filterBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            filterBtns.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
            currentFilter = btn.dataset.filter;
            renderVenues(currentFilter);
        });
    });
});
