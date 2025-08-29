#!/usr/bin/env node

const fs = require('fs');
const path = require('path');
const { execSync } = require('child_process');

console.log('🚀 Setting up Muhammad Hamza Portfolio Website...\n');

// Check Node.js version
const nodeVersion = process.version;
const majorVersion = parseInt(nodeVersion.slice(1).split('.')[0]);

if (majorVersion < 18) {
  console.error('❌ Node.js version 18 or higher is required');
  console.error(`   Current version: ${nodeVersion}`);
  console.error('   Please upgrade Node.js: https://nodejs.org/');
  process.exit(1);
}

console.log('✅ Node.js version check passed');

// Check if package.json exists
if (!fs.existsSync('package.json')) {
  console.error('❌ package.json not found');
  console.error('   Please run this script from the project root directory');
  process.exit(1);
}

console.log('✅ Project structure verified');

// Install dependencies
console.log('📦 Installing dependencies...');
try {
  execSync('npm install', { stdio: 'inherit' });
  console.log('✅ Dependencies installed successfully');
} catch (error) {
  console.error('❌ Failed to install dependencies');
  console.error('   Please run "npm install" manually');
  process.exit(1);
}

// Create .env.local file if it doesn't exist
const envPath = '.env.local';
if (!fs.existsSync(envPath)) {
  const envContent = `# Portfolio Website Environment Variables
# Add your environment variables here

# Example:
# VITE_ANALYTICS_ID=your-analytics-id
# VITE_CONTACT_EMAIL=your-email@example.com
`;
  
  fs.writeFileSync(envPath, envContent);
  console.log('✅ Created .env.local file for environment variables');
}

// Update replit.md with local setup information
const replitMdPath = 'replit.md';
if (fs.existsSync(replitMdPath)) {
  let content = fs.readFileSync(replitMdPath, 'utf8');
  
  const localSetupSection = `

## Local Development Setup

The portfolio has been successfully configured for local development:

### Setup Completed
- Dependencies installed successfully
- Environment file (.env.local) created
- Development server ready to start

### Running Locally
\`\`\`bash
# Start development server
npm run dev

# Build for production
npm run build

# Preview production build
npm run preview
\`\`\`

### Customization
- Update personal information in component files
- Modify project data in the projects section
- Customize social media links
- Add environment variables in .env.local

### Pages Available
- Home Page: / (with all sections)
- Experience Page: /experiences (detailed work history)

Last updated: ${new Date().toLocaleDateString()}
`;

  if (!content.includes('## Local Development Setup')) {
    content += localSetupSection;
    fs.writeFileSync(replitMdPath, content);
    console.log('✅ Updated project documentation');
  }
}

console.log('\n🎉 Portfolio setup completed successfully!');
console.log('\n📋 Next steps:');
console.log('   1. Run "npm run dev" to start the development server');
console.log('   2. Open http://localhost:5000 in your browser');
console.log('   3. Customize the content in the component files');
console.log('   4. Update social media links and contact information');
console.log('\n📚 Documentation: Check README.md for detailed instructions');
console.log('💡 Support: Contact muhammad.hamza@example.com for help');
console.log('\n🌟 Happy coding!');