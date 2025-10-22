# 🎮 LiWu Run - 3D Endless Runner Game

A modern, full-stack 3D endless runner game built with Next.js, Three.js, and Supabase. Features real-time 3D graphics, user authentication, persistent game data, and competitive leaderboards.

![LiWu Run](https://img.shields.io/badge/Next.js-14-black?style=for-the-badge&logo=next.js)
![Three.js](https://img.shields.io/badge/Three.js-r150-blue?style=for-the-badge&logo=three.js)
![Supabase](https://img.shields.io/badge/Supabase-Auth-green?style=for-the-badge&logo=supabase)

## ✨ Features

### 🎯 Gameplay
- **3D Graphics**: Beautiful 3D environment rendered with Three.js and React Three Fiber
- **Endless Runner**: Procedurally generated obstacles and collectibles
- **Dynamic Difficulty**: Game speed increases as you progress
- **Smooth Controls**: Responsive keyboard controls (Arrow keys or WASD)
- **Collision Detection**: Real-time physics and collision system

### 👤 User System
- **Authentication**: Secure user registration and login with Supabase
- **Profile Management**: Track your stats and game history
- **Persistent Data**: All your progress is saved to the cloud
- **Session Tracking**: Every game is recorded with detailed statistics

### 🏆 Competitive Features
- **Global Leaderboard**: Compete with players worldwide
- **High Scores**: Track your personal best
- **Coin Collection**: Accumulate coins across all your games
- **Game History**: Review your past performances

### 🎨 Modern UI/UX
- **Glassmorphism Design**: Beautiful frosted glass effects
- **Smooth Animations**: Polished transitions and effects
- **Responsive Design**: Works on desktop and tablet
- **Real-time HUD**: Live score, coins, health, and speed display

## 🚀 Getting Started

### Prerequisites

- Node.js 18 or higher
- A Supabase account (free tier works perfectly)

### Installation

1. **Clone the repository**
   ```bash
   git clone <your-repo-url>
   cd lio-run
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Set up Supabase**
   
   a. Create a new project at [supabase.com](https://supabase.com)
   
   b. In your Supabase project, go to the SQL Editor and run the following:

   ```sql
   -- Enable UUID extension
   CREATE EXTENSION IF NOT EXISTS "uuid-ossp";

   -- Create profiles table
   CREATE TABLE profiles (
     id UUID REFERENCES auth.users ON DELETE CASCADE PRIMARY KEY,
     username TEXT UNIQUE,
     total_coins INTEGER DEFAULT 0,
     high_score INTEGER DEFAULT 0,
     created_at TIMESTAMP WITH TIME ZONE DEFAULT TIMEZONE('utc'::text, NOW()) NOT NULL,
     updated_at TIMESTAMP WITH TIME ZONE DEFAULT TIMEZONE('utc'::text, NOW()) NOT NULL
   );

   -- Create game_sessions table
   CREATE TABLE game_sessions (
     id UUID DEFAULT uuid_generate_v4() PRIMARY KEY,
     user_id UUID REFERENCES auth.users ON DELETE CASCADE NOT NULL,
     score INTEGER DEFAULT 0,
     coins_collected INTEGER DEFAULT 0,
     duration INTEGER DEFAULT 0,
     created_at TIMESTAMP WITH TIME ZONE DEFAULT TIMEZONE('utc'::text, NOW()) NOT NULL
   );

   -- Enable Row Level Security
   ALTER TABLE profiles ENABLE ROW LEVEL SECURITY;
   ALTER TABLE game_sessions ENABLE ROW LEVEL SECURITY;

   -- Create policies
   CREATE POLICY "Public profiles are viewable by everyone"
     ON profiles FOR SELECT
     USING (true);

   CREATE POLICY "Users can insert their own profile"
     ON profiles FOR INSERT
     WITH CHECK (auth.uid() = id);

   CREATE POLICY "Users can update own profile"
     ON profiles FOR UPDATE
     USING (auth.uid() = id);

   CREATE POLICY "Users can view their own game sessions"
     ON game_sessions FOR SELECT
     USING (auth.uid() = user_id);

   CREATE POLICY "Users can insert their own game sessions"
     ON game_sessions FOR INSERT
     WITH CHECK (auth.uid() = user_id);

   -- Create function to handle new user
   CREATE OR REPLACE FUNCTION public.handle_new_user()
   RETURNS trigger AS $$
   BEGIN
     INSERT INTO public.profiles (id, username)
     VALUES (new.id, new.email);
     RETURN new;
   END;
   $$ LANGUAGE plpgsql SECURITY DEFINER;

   -- Create trigger for new user
   CREATE TRIGGER on_auth_user_created
     AFTER INSERT ON auth.users
     FOR EACH ROW EXECUTE PROCEDURE public.handle_new_user();
   ```

4. **Configure environment variables**

   Create a `.env.local` file in the root directory:

   ```env
   NEXT_PUBLIC_SUPABASE_URL=https://your-project.supabase.co
   NEXT_PUBLIC_SUPABASE_ANON_KEY=your-anon-key-here
   ```

   Get these values from your Supabase project settings (Settings → API)

5. **Run the development server**
   ```bash
   npm run dev
   ```

6. **Open the game**
   Navigate to [http://localhost:3000](http://localhost:3000)

## 🎮 How to Play

1. **Register/Login**: Create an account or log in to start playing
2. **Controls**: 
   - Press `←` `→` Arrow Keys or `A` `D` to move left/right
   - Avoid red obstacles (boxes, cones, cylinders)
   - Collect golden coins for points
3. **Survive**: You have 3 hearts - don't hit obstacles!
4. **Score**: 
   - Each coin = +10 points
   - Distance traveled = bonus points
   - Game speed increases over time
5. **Compete**: Check the leaderboard to see how you rank!

## 🏗️ Tech Stack

- **Frontend Framework**: Next.js 14 (App Router)
- **3D Graphics**: Three.js + React Three Fiber
- **3D Helpers**: @react-three/drei
- **Authentication**: Supabase Auth
- **Database**: Supabase (PostgreSQL)
- **State Management**: Zustand
- **Styling**: Tailwind CSS
- **Language**: TypeScript

## 📁 Project Structure

```
lio-run/
├── app/
│   ├── game/          # Main game page
│   ├── leaderboard/   # Global rankings
│   ├── login/         # Authentication
│   ├── profile/       # User profile & stats
│   ├── register/      # User registration
│   └── page.tsx       # Landing page
├── components/
│   └── game/
│       ├── CoinManager.tsx      # Coin spawning & collection
│       ├── GameHUD.tsx          # In-game UI overlay
│       ├── GameMenu.tsx         # Start menu
│       ├── GameOver.tsx         # Game over screen
│       ├── GameScene.tsx        # Main 3D scene
│       ├── Ground.tsx           # Game ground/track
│       ├── ObstacleManager.tsx  # Obstacle spawning & collision
│       └── Player.tsx           # Player character
├── lib/
│   ├── context/
│   │   └── AuthContext.tsx    # Auth state management
│   ├── store/
│   │   └── gameStore.ts       # Game state (Zustand)
│   ├── supabase/
│   │   ├── client.ts          # Browser client
│   │   ├── server.ts          # Server client
│   │   └── middleware.ts      # Auth middleware
│   └── types/
│       └── database.types.ts  # TypeScript types
└── middleware.ts              # Next.js middleware
```

## 🎯 Game Mechanics

### Scoring System
- **Coins**: +10 points each
- **Distance**: Automatic score increase
- **Speed Multiplier**: Increases every 50 meters

### Difficulty Progression
- Base speed: 5 units/second
- Speed increases by 0.1 every 50 meters
- Max speed: 15 units/second
- Obstacle spawn rate increases with speed

### Lane System
- 5 lanes: [-6, -3, 0, 3, 6] units
- Player moves between lanes
- Obstacles and coins spawn in random lanes

## 🔧 Development

### Available Scripts

```bash
npm run dev      # Start development server
npm run build    # Build for production
npm run start    # Start production server
npm run lint     # Run ESLint
```

### Adding Features

The codebase is modular and easy to extend:

- Add new obstacle types in `ObstacleManager.tsx`
- Modify game difficulty in `gameStore.ts`
- Add power-ups by creating a new manager component
- Customize player appearance in `Player.tsx`

## 🐛 Troubleshooting

**Issue**: Environment variables not loading
- **Solution**: Make sure `.env.local` is in the root directory and restart the dev server

**Issue**: 3D scene not rendering
- **Solution**: Check browser console for WebGL errors. Ensure your browser supports WebGL 2.0

**Issue**: Authentication errors
- **Solution**: Verify Supabase credentials and check that RLS policies are set correctly

**Issue**: Database errors
- **Solution**: Ensure all SQL scripts have been run in Supabase SQL Editor

## 📝 License

This project is open source and available under the MIT License.

## 🤝 Contributing

Contributions are welcome! Feel free to:
- Report bugs
- Suggest new features
- Submit pull requests

## 🎉 Credits

Built with ❤️ using:
- [Next.js](https://nextjs.org/)
- [Three.js](https://threejs.org/)
- [React Three Fiber](https://docs.pmnd.rs/react-three-fiber)
- [Supabase](https://supabase.com/)
- [Tailwind CSS](https://tailwindcss.com/)

---

**Ready to run?** 🏃‍♂️ Start the game and see how far you can go!
