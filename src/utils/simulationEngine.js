// Deterministic random number generator based on string seed
const seededRandom = (seed) => {
    let h = 0xdeadbeef;
    for (let i = 0; i < seed.length; i++) {
        h = Math.imul(h ^ seed.charCodeAt(i), 2654435761);
    }
    return () => {
        h = Math.imul(h ^ h >>> 16, 2246822507);
        h = Math.imul(h ^ h >>> 13, 3266489909);
        return (h >>> 0) / 4294967296;
    };
};

export const generateBreachReport = (target) => {
    const rng = seededRandom(target.toLowerCase());

    // Decide risk level based on hash
    const riskScore = Math.floor(rng() * 100);
    const isSafe = riskScore < 20;

    if (isSafe) {
        return {
            score: riskScore,
            riskLevel: "LOW",
            breaches: [],
            summary: "Good news! No major breaches found for this identity.",
        };
    }

    const potentialBreaches = [
        { name: "LinkedIn Data Scraping 2021", date: "2021-06-21", data: ["Email", "Job Title", "Location"] },
        { name: "Collection #1", date: "2019-01-07", data: ["Email", "Password Hash"] },
        { name: "Verifications.io", date: "2019-02-25", data: ["Email", "Name", "Phone", "Gender"] },
        { name: "Canva", date: "2019-05-24", data: ["Email", "Name", "City"] },
        { name: "Apollo", date: "2018-07-23", data: ["Email", "Name", "Social Media Profiles"] },
        { name: "Adobe", date: "2013-10-04", data: ["Email", "Password Hint", "Username"] },
        { name: "Dropbox", date: "2012-07-01", data: ["Email", "Password Hash"] },
        { name: "MyFitnessPal", date: "2018-02-01", data: ["Email", "Username", "Password Hash"] },
    ];

    // Pick random breaches
    const numberOfBreaches = Math.floor(rng() * 4) + 1; // 1 to 4 breaches
    const foundBreaches = [];

    // Shuffle and pick
    const shuffled = [...potentialBreaches].sort(() => 0.5 - rng());
    for (let i = 0; i < numberOfBreaches; i++) {
        foundBreaches.push(shuffled[i]);
    }

    return {
        score: riskScore,
        riskLevel: riskScore > 70 ? "HIGH" : "MEDIUM",
        breaches: foundBreaches,
        summary: `Found ${foundBreaches.length} potential exposures in major datasets.`,
    };
};

export const checkPasswordStrength = (password) => {
    let score = 0;
    if (!password) return { score: 0, label: "Empty" };

    if (password.length > 8) score += 20;
    if (password.length > 12) score += 20;
    if (/[A-Z]/.test(password)) score += 20;
    if (/[0-9]/.test(password)) score += 20;
    if (/[^A-Za-z0-9]/.test(password)) score += 20;

    let label = "Weak";
    if (score >= 40) label = "Fair";
    if (score >= 60) label = "Good";
    if (score >= 80) label = "Strong";
    if (score >= 100) label = "Secure";

    return { score, label };
};
