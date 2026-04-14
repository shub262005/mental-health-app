export const modelWeights = {
    intercept: 8.305263663259456,
    coefficients: {
        "Facebook": 0.07322088131180587,
        "Instagram": -0.26740749032048283,
        "KakaoTalk": -0.48299284853507185,
        "LINE": 0.4518958841884795,
        "LinkedIn": 0.24483349539977575,
        "Snapchat": -0.5265160722064424,
        "TikTok": -0.29809955719845893,
        "Twitter": 0.443585946122644,
        "VKontakte": 0.15572626888949548,
        "WeChat": 0.08687960228867575,
        "WhatsApp": 0.2589712893410997,
        "YouTube": -0.14009739928147757,
        "Age": -0.011368761569645381,
        "Avg_Daily_Usage_Hours": -0.5744579894572784,
        "Sleep_Hours_Per_Night": 0.158782912904874
    },
    platforms: [
        "Facebook",
        "Instagram",
        "KakaoTalk",
        "LINE",
        "LinkedIn",
        "Snapchat",
        "TikTok",
        "Twitter",
        "VKontakte",
        "WeChat",
        "WhatsApp",
        "YouTube"
    ]
};

export function predictMentalHealthScore(age, platform, usageHours, sleepHours) {
    let score = modelWeights.intercept;
    
    score += age * modelWeights.coefficients.Age;
    score += usageHours * modelWeights.coefficients.Avg_Daily_Usage_Hours;
    score += sleepHours * modelWeights.coefficients.Sleep_Hours_Per_Night;
    
    if (modelWeights.coefficients[platform] !== undefined) {
        score += modelWeights.coefficients[platform];
    }
    
    // Cap score at 10 and floor at 0
    return Math.max(0, Math.min(10, score));
}
