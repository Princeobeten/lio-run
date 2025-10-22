# Contributing to LiWu Run

Thank you for your interest in contributing to LiWu Run! We welcome contributions from everyone.

## 🤝 How to Contribute

### Reporting Bugs

If you find a bug, please create an issue with:
- A clear description of the bug
- Steps to reproduce
- Expected behavior
- Actual behavior
- Screenshots if applicable
- Your environment (OS, browser, Node version)

### Suggesting Features

We love new ideas! To suggest a feature:
- Check if it's already been suggested in issues
- Create a new issue with the "Feature Request" label
- Describe the feature and why it would be useful
- Include mockups or examples if possible

### Pull Requests

1. **Fork the repository**
   ```bash
   git clone https://github.com/yourusername/lio-run.git
   cd lio-run
   ```

2. **Create a branch**
   ```bash
   git checkout -b feature/your-feature-name
   ```

3. **Make your changes**
   - Follow the existing code style
   - Add comments for complex logic
   - Update documentation if needed

4. **Test your changes**
   ```bash
   npm run dev
   npm run lint
   npm run build
   ```

5. **Commit your changes**
   ```bash
   git commit -m "Add: Brief description of your changes"
   ```

6. **Push to your fork**
   ```bash
   git push origin feature/your-feature-name
   ```

7. **Create a Pull Request**
   - Go to the original repository
   - Click "New Pull Request"
   - Select your fork and branch
   - Fill out the PR template

## 💻 Development Setup

1. Install dependencies:
   ```bash
   npm install
   ```

2. Set up environment variables:
   - Copy `.env.local.example` to `.env.local`
   - Add your Supabase credentials

3. Run the development server:
   ```bash
   npm run dev
   ```

4. Open [http://localhost:3000](http://localhost:3000)

## 📝 Code Style

- Use TypeScript for type safety
- Follow the existing code structure
- Use meaningful variable and function names
- Add comments for complex logic
- Keep components small and focused
- Use functional components with hooks

## 🎯 Areas for Contribution

- **New Game Features**: Power-ups, different game modes, new obstacles
- **UI/UX Improvements**: Better animations, sound effects, mobile support
- **Performance**: Optimize rendering, reduce bundle size
- **Documentation**: Improve README, add tutorials, create video guides
- **Testing**: Add unit tests, integration tests
- **Accessibility**: Improve keyboard navigation, screen reader support

## 🐛 Known Issues

Check the [Issues](https://github.com/yourusername/lio-run/issues) page for known bugs and planned features.

## 📖 Resources

- [Next.js Documentation](https://nextjs.org/docs)
- [Three.js Documentation](https://threejs.org/docs/)
- [React Three Fiber](https://docs.pmnd.rs/react-three-fiber)
- [Supabase Documentation](https://supabase.com/docs)

## ❓ Questions?

Feel free to open a discussion or reach out to the maintainers.

Thank you for contributing! 🎉

