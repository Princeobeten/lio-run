# ⚡ Quick Start Guide

Get LiWu Run running in 5 minutes!

## 🚀 Fast Setup

### 1. Install Dependencies
```bash
npm install
```

### 2. Setup Supabase

**A. Create Project**
- Go to [supabase.com](https://supabase.com)
- Click "New Project"
- Choose a name and password

**B. Run SQL Setup**

Copy and paste this into your Supabase SQL Editor:

```sql
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";

CREATE TABLE profiles (
  id UUID REFERENCES auth.users ON DELETE CASCADE PRIMARY KEY,
  username TEXT UNIQUE,
  total_coins INTEGER DEFAULT 0,
  high_score INTEGER DEFAULT 0,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT TIMEZONE('utc'::text, NOW()) NOT NULL,
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT TIMEZONE('utc'::text, NOW()) NOT NULL
);

CREATE TABLE game_sessions (
  id UUID DEFAULT uuid_generate_v4() PRIMARY KEY,
  user_id UUID REFERENCES auth.users ON DELETE CASCADE NOT NULL,
  score INTEGER DEFAULT 0,
  coins_collected INTEGER DEFAULT 0,
  duration INTEGER DEFAULT 0,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT TIMEZONE('utc'::text, NOW()) NOT NULL
);

ALTER TABLE profiles ENABLE ROW LEVEL SECURITY;
ALTER TABLE game_sessions ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Public profiles are viewable by everyone" ON profiles FOR SELECT USING (true);
CREATE POLICY "Users can insert their own profile" ON profiles FOR INSERT WITH CHECK (auth.uid() = id);
CREATE POLICY "Users can update own profile" ON profiles FOR UPDATE USING (auth.uid() = id);
CREATE POLICY "Users can view their own game sessions" ON game_sessions FOR SELECT USING (auth.uid() = user_id);
CREATE POLICY "Users can insert their own game sessions" ON game_sessions FOR INSERT WITH CHECK (auth.uid() = user_id);

CREATE OR REPLACE FUNCTION public.handle_new_user()
RETURNS trigger AS $$
BEGIN
  INSERT INTO public.profiles (id, username) VALUES (new.id, new.email);
  RETURN new;
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;

CREATE TRIGGER on_auth_user_created AFTER INSERT ON auth.users
FOR EACH ROW EXECUTE PROCEDURE public.handle_new_user();
```

### 3. Get API Keys

- In Supabase, go to **Settings** → **API**
- Copy the **Project URL**
- Copy the **anon/public key**

### 4. Create Environment File

Create `.env.local` in the project root:

```env
NEXT_PUBLIC_SUPABASE_URL=paste-your-url-here
NEXT_PUBLIC_SUPABASE_ANON_KEY=paste-your-key-here
```

### 5. Run the Game!

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) 🎮

## 🎮 First Steps

1. **Register**: Click "Sign Up" and create an account
2. **Play**: You'll be redirected to the game
3. **Controls**: Use `←` `→` or `A` `D` to move
4. **Collect**: Grab gold coins 🪙
5. **Avoid**: Don't hit red obstacles 🚧
6. **Survive**: You have 3 hearts ❤️

## 🎯 Tips

- Game gets faster as you go
- Coins = +10 points each
- Hit ESC or P to pause
- Check leaderboard to see rankings
- View profile to see your stats

## ❓ Troubleshooting

**Can't connect to Supabase?**
- Check your `.env.local` file exists
- Verify the URL and key are correct
- Restart the dev server (`Ctrl+C` then `npm run dev`)

**Authentication not working?**
- Make sure SQL scripts ran successfully
- Check Supabase dashboard for errors
- Verify tables were created

**3D scene won't load?**
- Check browser console for errors
- Make sure your browser supports WebGL
- Try a different browser (Chrome/Firefox recommended)

## 📚 Next Steps

- Read [README.md](./README.md) for full documentation
- Check [DEPLOYMENT.md](./DEPLOYMENT.md) to go live
- See [CONTRIBUTING.md](./CONTRIBUTING.md) to add features

---

**That's it!** You're ready to play! 🚀

Have fun and try to beat the high score! 🏆

