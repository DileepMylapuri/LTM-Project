import { formatDistanceToNow, format, differenceInDays, differenceInYears, isPast, isFuture } from 'date-fns'

export const formatDate = (date) => {
    if (!date) return 'Not set'
    try {
        return format(new Date(date), 'MMMM d, yyyy')
    } catch { return 'Invalid date' }
}

export const formatShortDate = (date) => {
    if (!date) return ''
    try {
        return format(new Date(date), 'MMM d, yyyy')
    } catch { return '' }
}

export const timeAgo = (date) => {
    if (!date) return ''
    try {
        return formatDistanceToNow(new Date(date), { addSuffix: true })
    } catch { return '' }
}

export const getWeddingStatus = (weddingDate) => {
    if (!weddingDate) return null
    try {
        const date = new Date(weddingDate)
        const today = new Date()
        if (isFuture(date)) {
            const days = differenceInDays(date, today)
            if (days === 0) return { type: 'today', message: "Your big day is TODAY! 🎊", color: 'rose' }
            if (days === 1) return { type: 'tomorrow', message: "Your wedding is tomorrow! 🌸", color: 'rose' }
            return { type: 'upcoming', message: `${days} days until your special day! 💐`, color: 'gold' }
        }
        if (isPast(date)) {
            const days = Math.abs(differenceInDays(date, today))
            const years = differenceInYears(today, date)
            if (days === 0) return { type: 'today', message: "Happy Wedding Day! 🎉", color: 'rose' }
            if (years >= 1) {
                const months = Math.floor((days - years * 365) / 30)
                return {
                    type: 'anniversary',
                    message: years === 1 && months === 0
                        ? `1 year of love! Happy Anniversary! 💍`
                        : `${years} year${years > 1 ? 's' : ''} of beautiful memories! 💕`,
                    color: 'rose'
                }
            }
            return { type: 'newlywed', message: `${days} days of married bliss! 💑`, color: 'gold' }
        }
    } catch { return null }
    return null
}

export const formatFileSize = (bytes) => {
    if (!bytes || bytes === 0) return '0 B'
    const sizes = ['B', 'KB', 'MB', 'GB', 'TB']
    const i = Math.floor(Math.log(bytes) / Math.log(1024))
    return `${(bytes / Math.pow(1024, i)).toFixed(1)} ${sizes[i]}`
}

export const getCategoryColor = (category) => {
    const map = {
        'Wedding Ceremony': 'bg-rose-100 text-rose-700',
        'Wedding Reception': 'bg-pink-100 text-pink-700',
        'Family Photos': 'bg-amber-100 text-amber-700',
        'Friends': 'bg-emerald-100 text-emerald-700',
        'Honeymoon': 'bg-sky-100 text-sky-700',
        'Pre-Wedding': 'bg-violet-100 text-violet-700',
        'Engagement': 'bg-fuchsia-100 text-fuchsia-700',
        'Getting Ready': 'bg-orange-100 text-orange-700',
        'Venue & Decor': 'bg-teal-100 text-teal-700',
        'Other': 'bg-gray-100 text-gray-600',
    }
    return map[category] || 'bg-gray-100 text-gray-600'
}

export const getCategoryEmoji = (category) => {
    const map = {
        'Wedding Ceremony': '💒',
        'Wedding Reception': '🥂',
        'Family Photos': '👨‍👩‍👧‍👦',
        'Friends': '🫂',
        'Honeymoon': '🏝️',
        'Pre-Wedding': '💐',
        'Engagement': '💍',
        'Getting Ready': '💄',
        'Venue & Decor': '🌸',
        'Other': '📸',
    }
    return map[category] || '📸'
}

export const CATEGORIES = [
    'Wedding Ceremony', 'Wedding Reception', 'Family Photos', 'Friends',
    'Honeymoon', 'Pre-Wedding', 'Engagement', 'Getting Ready', 'Venue & Decor', 'Other'
]

export const WEDDING_QUOTES = [
    "A great marriage is not when the perfect couple comes together, but when an imperfect couple learns to enjoy their differences.",
    "The best thing to hold onto in life is each other.",
    "A wedding is a day, a marriage is a lifetime.",
    "Every love story is beautiful, but ours is my favorite.",
    "You don't marry someone you can live with — you marry the person you cannot live without.",
    "Love is composed of a single soul inhabiting two bodies.",
    "In all the world, there is no heart for me like yours.",
    "Grow old with me, the best is yet to be.",
]

export const getPasswordStrength = (password) => {
    if (!password) return { score: 0, label: '', color: '' }
    let score = 0
    if (password.length >= 8) score++
    if (password.length >= 12) score++
    if (/[A-Z]/.test(password)) score++
    if (/[0-9]/.test(password)) score++
    if (/[^A-Za-z0-9]/.test(password)) score++
    if (score <= 1) return { score, label: 'Weak', color: 'bg-red-500', width: '20%' }
    if (score <= 2) return { score, label: 'Fair', color: 'bg-orange-400', width: '40%' }
    if (score <= 3) return { score, label: 'Good', color: 'bg-yellow-400', width: '60%' }
    if (score <= 4) return { score, label: 'Strong', color: 'bg-green-400', width: '80%' }
    return { score, label: 'Very Strong', color: 'bg-green-600', width: '100%' }
}