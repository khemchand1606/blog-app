export interface Article {
  id: string;
  title: string;
  description: string;
  author: string;
  authorAvatar: string;
  imageSrc: string;
  imageAlt: string;
  date: string;
  category: string;
  content: string; // Markdown content
  heroImage?: string;
  aboutAuthor?: string;
  prevArticle?: {
    id: string;
    title: string;
  };
  nextArticle?: {
    id: string;
    title: string;
  };
}

export const articles: Article[] = [
  {
    id: "507f1f77bcf86cd799439011",
    title: "The Ultimate Guide To Full-Body Workouts",
    description:
      "Discover workouts that target every muscle group, helping you build strength and endurance.",
    author: "Alex Carter",
    authorAvatar: "https://i.pravatar.cc/150?u=alex",
    imageSrc: "/assets/body-workout.svg", 
    imageAlt: "Gym",
    date: "22 JANUARY 2024",
    category: "Fitness",
    heroImage:
      "https://images.unsplash.com/photo-1534438327276-14e5300c3a48?q=80&w=2070&auto=format&fit=crop",
    content: `Discover workouts that target every muscle group, helping you build strength and endurance. Perfect for beginners and seasoned gym-goers alike. Full-body workouts are one of the most efficient ways to improve your overall fitness, as they engage multiple muscle groups simultaneously and maximize your time in the gym.

## Why Full-Body Workouts Matter

When you focus on full-body training, you're not just building muscle—you're creating a foundation of functional strength that translates to everyday activities. Whether you're lifting groceries, playing with your kids, or simply moving through your day with more confidence, full-body workouts prepare your body for real-world challenges.

The beauty of full-body workouts lies in their versatility. You can perform them with minimal equipment, making them accessible whether you're at a fully-equipped gym or working out at home with just a set of dumbbells or resistance bands.

## Key Benefits of Full-Body Training

### 1. Time Efficiency

One of the biggest advantages of full-body workouts is their time efficiency. Instead of spending hours targeting individual muscle groups, you can complete an effective workout in 45-60 minutes. This makes it easier to maintain consistency, which is crucial for long-term fitness success.

### 2. Improved Functional Movement

Full-body exercises like squats, deadlifts, and push-ups mimic natural movement patterns. This means you're not just building muscle in isolation—you're training your body to work as a cohesive unit, improving coordination, balance, and overall movement quality.

### 3. Enhanced Calorie Burn

Because full-body workouts engage multiple muscle groups simultaneously, they create a greater metabolic demand. This means you'll burn more calories during and after your workout, making full-body training an excellent choice for those looking to manage their weight while building strength.

> "With over a decade of experience in the fitness industry, Alex specializes in strength training and functional fitness. Certified by NASM, Alex designs workout programs that build strength and confidence."`,
    aboutAuthor:
      "With over a decade of experience in the fitness industry, Alex specializes in strength training. Certified by NASM and known for his motivational style, Alex designs workout programs that are challenging yet achievable.",
    prevArticle: {
      id: "507f1f77bcf86cd799439014",
      title: "Building Core Strength: Exercises And Benefits",
    },
    nextArticle: {
      id: "507f1f77bcf86cd799439012",
      title: "5 Tips For Better Cardio Sessions",
    },
  },
  {
    id: "507f1f77bcf86cd799439012",
    title: "5 Tips For Better Cardio Sessions",
    description:
      "Improve your cardio performance with these simple but effective techniques.",
    author: "May Li",
    authorAvatar: "https://i.pravatar.cc/150?u=may",
    imageSrc: "/assets/cardio-session.svg",
    imageAlt: "Run",
    date: "18 JANUARY 2024",
    category: "Cardio",
    heroImage:
      "https://images.unsplash.com/photo-1518611012118-696072aa579a?q=80&w=2070&auto=format&fit=crop",
    content: `Cardiovascular exercise is essential for maintaining heart health and overall fitness. Here are five proven tips to maximize your cardio sessions and get the most out of your workouts.

## 1. Start with a Proper Warm-Up

Always begin your cardio session with a 5-10 minute warm-up. This prepares your cardiovascular system and reduces the risk of injury. A good warm-up gradually increases your heart rate and loosens your muscles.

## 2. Find Your Target Heart Rate Zone

Understanding your target heart rate zone helps you exercise at the right intensity. The general formula is 220 minus your age, then aim for 50-85% of that maximum during your workout.

> "Consistency is key when it comes to cardiovascular fitness. Small, regular sessions are more effective than occasional intense workouts."

## 3. Mix Up Your Routine

Variety prevents boredom and challenges different muscle groups. Alternate between running, cycling, swimming, and other cardio activities to keep your body guessing and your mind engaged.

## 4. Stay Hydrated

Proper hydration is crucial for optimal performance. Drink water before, during, and after your cardio sessions to maintain energy levels and prevent dehydration.

## 5. Cool Down and Stretch

End each session with a 5-minute cool-down period followed by stretching. This helps your heart rate return to normal gradually and improves flexibility.`,
    aboutAuthor:
      "May Li is a certified personal trainer specializing in cardiovascular fitness and endurance training. With over 8 years of experience, she helps clients achieve their fitness goals through science-based training methods.",
    prevArticle: {
      id: "507f1f77bcf86cd799439011",
      title: "The Ultimate Guide To Full-Body Workouts",
    },
    nextArticle: {
      id: "507f1f77bcf86cd799439013",
      title: "Meal Prep Basics For Gym Enthusiasts",
    },
  },
  {
    id: "507f1f77bcf86cd799439013",
    title: "Meal Prep Basics For Gym Enthusiasts",
    description:
      "Fuel your workouts with balanced, easy-to-prepare meals. A guide on planning.",
    author: "Sarah Smith",
    authorAvatar: "https://i.pravatar.cc/150?u=sarah",
    imageSrc: "/assets/gym-enthusists.svg",
    imageAlt: "Food",
    date: "15 JANUARY 2024",
    category: "Nutrition",
    heroImage:
      "https://images.unsplash.com/photo-1490645935967-10de6ba17061?q=80&w=2070&auto=format&fit=crop",
    content: `Proper nutrition is the foundation of any successful fitness journey. Meal prep can save you time, money, and help you stay on track with your nutritional goals.

## Why Meal Prep Matters

Meal preparation ensures you always have healthy, balanced meals ready when you need them. This prevents last-minute unhealthy choices and helps you maintain consistency with your diet.

## Essential Macronutrients

A well-balanced meal should include:

- **Proteins**: Essential for muscle repair and growth
- **Carbohydrates**: Provide energy for your workouts
- **Fats**: Support hormone production and nutrient absorption

> "The best meal plan is the one you can stick to consistently. Start simple and gradually build more complex meal prep routines."

## Meal Prep Tips

1. **Plan Your Meals**: Decide what you'll eat for the week ahead
2. **Batch Cooking**: Prepare large quantities of proteins, grains, and vegetables
3. **Proper Storage**: Use quality containers that keep food fresh
4. **Portion Control**: Pre-portion meals to avoid overeating
5. **Variety**: Rotate recipes to prevent meal fatigue

## Sample Meal Prep Schedule

- **Sunday**: Prepare proteins and grains for the week
- **Wednesday**: Mid-week refresh of fresh vegetables
- **Daily**: Assemble meals from prepped ingredients

Remember, meal prep doesn't have to be complicated. Start with preparing 2-3 meals per week and gradually increase as you become more comfortable with the process.`,
    aboutAuthor:
      "Sarah Smith is a registered dietitian and nutrition coach with a passion for helping athletes and fitness enthusiasts optimize their nutrition. She combines scientific knowledge with practical meal prep strategies.",
    prevArticle: {
      id: "507f1f77bcf86cd799439012",
      title: "5 Tips For Better Cardio Sessions",
    },
    nextArticle: {
      id: "507f1f77bcf86cd799439014",
      title: "Building Core Strength: Exercises And Benefits",
    },
  },
  {
    id: "507f1f77bcf86cd799439014",
    title: "Building Core Strength: Exercises And Benefits",
    description:
      "A strong core is essential for stability and injury prevention. Learn the best exercises here.",
    author: "Emily Rodriguez",
    authorAvatar: "https://i.pravatar.cc/150?u=emily",
    imageSrc: "/assets/core-strength.svg",
    imageAlt: "Core",
    date: "10 JANUARY 2024",
    category: "Strength",
    heroImage:
      "https://images.unsplash.com/photo-1571019614242-c5c5dee9f50b?q=80&w=2070&auto=format&fit=crop",
    content: `A strong core is the foundation of all movement. It provides stability, improves posture, and helps prevent injuries. Whether you're lifting weights, running, or performing daily activities, core strength is essential.

## Understanding Your Core

Your core isn't just your abs. It includes:

- Rectus abdominis (six-pack muscles)
- Obliques (side muscles)
- Transverse abdominis (deep core)
- Erector spinae (back muscles)
- Hip flexors and glutes

## Top Core Exercises

### 1. Plank
Hold a plank position for 30-60 seconds. Focus on keeping your body in a straight line from head to heels.

### 2. Dead Bug
Lie on your back and alternate extending opposite arm and leg while maintaining core engagement.

### 3. Russian Twists
Sit with knees bent, lean back slightly, and rotate your torso side to side while holding a weight.

> "Core strength isn't about having visible abs—it's about functional strength that supports everything you do."

## Benefits of Core Training

- **Improved Posture**: Strong core muscles help maintain proper alignment
- **Injury Prevention**: Reduces risk of lower back pain and injuries
- **Better Performance**: Enhances power transfer in athletic movements
- **Daily Function**: Makes everyday activities easier and safer

## Training Frequency

Aim for 2-3 core-focused sessions per week. You can incorporate core exercises into your existing workout routine or dedicate specific days to core training. Remember, quality over quantity—focus on proper form and controlled movements.`,
    aboutAuthor:
      "Emily Rodriguez is a strength and conditioning coach with expertise in functional movement and core stability. She works with athletes and fitness enthusiasts to build strong, resilient bodies.",
    prevArticle: {
      id: "507f1f77bcf86cd799439013",
      title: "Meal Prep Basics For Gym Enthusiasts",
    },
    nextArticle: {
      id: "507f1f77bcf86cd799439011",
      title: "The Ultimate Guide To Full-Body Workouts",
    },
  },
];

// Helper function to get article by ID
export function getArticleById(id: string): Article | undefined {
  return articles.find((article) => article.id === id);
}

// Helper function to get all articles
export function getAllArticles(): Article[] {
  return articles;
}

// Helper function to get all article IDs
export function getAllArticleIds(): string[] {
  return articles.map((article) => article.id);
}


