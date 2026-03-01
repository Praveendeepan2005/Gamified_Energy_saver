/**
 * challengeMessages.js
 *
 * Defines pools of professional, category-specific motivational messages
 * for each challenge type. Each pool contains multiple messages to allow rotation
 * so that users do not see the same text on repeated daily completions.
 *
 * Design principles:
 * - No emojis or casual language.
 * - Each message reinforces the specific behavioral goal of that challenge type.
 * - Messages are selected via a deterministic rotation (based on day-of-year)
 *   so the same family sees a different message each day without randomness.
 */

const messagePool = {
    /**
     * 'threshold' challenges: awareness-based — stay under a fixed daily kWh limit.
     * Goal: Reinforce habit formation around consumption limits.
     */
    threshold: [
        'You stayed within today\'s energy limit. Consistent adherence to usage thresholds is the foundation of long-term efficiency.',
        'Usage target met. Maintaining discipline around consumption limits has a measurable impact over time.',
        'Today\'s limit was respected. Staying within defined thresholds demonstrates sound energy management practice.',
        'You met the daily threshold. Repeating this pattern builds lasting behavioral change in household energy use.',
        'Energy usage remained within the target boundary today. This level of awareness directly reduces your carbon footprint.',
    ],

    /**
     * 'improvement' challenges: progress-based — use less energy than the previous logged day.
     * Goal: Encourage continuous incremental improvement in energy behavior.
     */
    improvement: [
        'Today\'s usage was lower than your previous entry. Incremental reductions, sustained over time, drive significant efficiency gains.',
        'You recorded a reduction in energy consumption. Consistent downward trends are the most reliable indicator of behavioral progress.',
        'Energy use declined compared to your last log. Each step down in usage contributes to a stronger efficiency record.',
        'You improved on your previous reading. Progress does not have to be dramatic to be meaningful — direction matters.',
        'Good progress. Reducing usage day over day reflects a disciplined approach to household energy management.',
    ],

    /**
     * 'percentage' challenges: efficiency-based — reduce usage by a specific percentage vs previous day.
     * Goal: Drive meaningful, measurable single-day efficiency effort.
     */
    percentage: [
        'You achieved the required percentage reduction today. This level of actively managed efficiency reinforces strong energy habits.',
        'Target reduction reached. Achieving percentage-based goals demonstrates deliberate, outcome-focused energy management.',
        'The efficiency target was met. Percentage-based reductions require intentional effort — well done on following through.',
        'You reached the reduction threshold. Connecting specific actions to measured outcomes is what builds lasting energy awareness.',
        'Goal achieved. Reaching a percentage reduction benchmark shows that your household responds appropriately to conservation goals.',
    ],

    /**
     * 'streak' challenges: consistency-based — maintain a saving streak for N+ days.
     * Goal: Reward sustained, consistent engagement with the platform.
     */
    streak: [
        'Your streak milestone has been reached. Sustained consistency over multiple days is the clearest indicator of behavioral commitment.',
        'Streak requirement fulfilled. Maintaining a savings pattern across consecutive days reflects strong household discipline.',
        'The streak target was met. Long-term consistency in energy tracking has compounding benefits on both usage and awareness.',
        'Streak milestone reached. Continuous engagement with daily tracking is what separates intent from actual efficiency improvement.',
        'You have maintained the required streak. Repeated daily action, even in small amounts, builds the habits that produce lasting change.',
    ],

    /**
     * 'rank' challenges: competition-based — achieve a top-N position on the leaderboard.
     * Goal: Drive competitive performance and social accountability.
     */
    rank: [
        'You have secured a top position on the leaderboard. Competitive performance reflects both consistency and strong energy management.',
        'Leaderboard target achieved. Ranking among top performers indicates that your household\'s approach to energy tracking is working.',
        'You are within the required rank threshold. Maintaining competitive standing requires sustained effort across multiple dimensions.',
        'Top rank reached. Performing well on the leaderboard reflects a combination of efficiency, consistency, and active engagement.',
        'Leaderboard goal met. Reaching and sustaining a competitive rank is a reliable signal of well-managed household energy behavior.',
    ],

    /**
     * Fallback for unknown or undefined challenge categories.
     */
    default: [
        'Challenge objective completed. Your continued engagement with energy goals contributes to measurable household efficiency.',
        'Today\'s challenge was successfully completed. Tracking progress against defined goals is the foundation of effective energy management.',
        'Objective met. Consistent completion of energy challenges reinforces the habits that lead to long-term sustainability.',
    ],
};

/**
 * Returns a deterministic, rotating message for a given challenge category.
 *
 * The message index is calculated based on the current day-of-year modulo pool size.
 * This ensures:
 * - The same family sees a different message each new calendar day.
 * - Rotation is predictable and does not rely on database state.
 * - No two consecutive days return the same message (for pools of size >= 2).
 *
 * @param {string} category - The challenge category (e.g. 'threshold', 'improvement').
 * @returns {string} A professional motivational message specific to the category.
 */
function getChallengeMessage(category) {
    const pool = messagePool[category] || messagePool.default;

    // Compute day-of-year for deterministic daily rotation.
    const now = new Date();
    const start = new Date(now.getFullYear(), 0, 0);
    const diff = now - start;
    const dayOfYear = Math.floor(diff / (1000 * 60 * 60 * 24));

    const index = dayOfYear % pool.length;
    return pool[index];
}

module.exports = { getChallengeMessage };
