#!/usr/bin/env node

import { execSync } from 'child_process';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import readline from 'readline';

// Enable keypress events
readline.emitKeypressEvents(process.stdin);

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const args = process.argv.slice(2);
const projectName = args[0] || 'my-next-app';

if (!projectName) {
  console.error('Please specify a project name:');
  console.log('  npx create-webbx-app my-app');
  process.exit(1);
}

const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout
});

const question = (prompt) => {
  return new Promise((resolve) => {
    rl.question(prompt, resolve);
  });
};

const createInteractiveMenu = (title, options, defaultIndex = 0) => {
  return new Promise((resolve) => {
    let selectedIndex = defaultIndex;
    
    const displayMenu = () => {
      // Clear screen and move cursor to top
      console.clear();
      console.log('\n🚀 Welcome to Next.js App Template Generator!\n');
      console.log(`Creating a new Next.js app: ${projectName}\n`);
      
      console.log(title);
      options.forEach((option, index) => {
        const prefix = index === selectedIndex ? '❯' : ' ';
        const style = index === selectedIndex ? '\x1b[36m\x1b[1m' : '\x1b[0m'; // Cyan and bold for selected
        const reset = '\x1b[0m';
        console.log(`${prefix} ${style}${option}${reset}`);
      });
      console.log('\n↑↓ Navigate • Enter to select');
    };

    const handleKeypress = (str, key) => {
      if (key.ctrl && key.name === 'c') {
        process.exit(0);
      }

      switch (key.name) {
        case 'up':
          selectedIndex = selectedIndex > 0 ? selectedIndex - 1 : options.length - 1;
          displayMenu();
          break;
        case 'down':
          selectedIndex = selectedIndex < options.length - 1 ? selectedIndex + 1 : 0;
          displayMenu();
          break;
        case 'return':
          process.stdin.removeListener('keypress', handleKeypress);
          process.stdin.setRawMode(false);
          process.stdin.resume();
          resolve(selectedIndex);
          break;
      }
    };

    // Enable raw mode and keypress events
    process.stdin.setRawMode(true);
    process.stdin.resume();
    process.stdin.setEncoding('utf8');
    process.stdin.on('keypress', handleKeypress);

    // Display initial menu
    displayMenu();
  });
};

// Unselected categories are removed from the template's package.json
const OPTIONAL_PACKAGES = {
  stateManagement: ['zustand'],
  dataFetching: ['@tanstack/react-query', '@tanstack/react-query-devtools'],
  animation: ['framer-motion'],
  fileHandling: ['react-dropzone'],
};

function detectPackageManager() {
  try {
    execSync('bun --version', { stdio: 'ignore' });
    return 'bun';
  } catch {
    try {
      execSync('yarn --version', { stdio: 'ignore' });
      return 'yarn';
    } catch {
      return 'npm';
    }
  }
}

function getInstallCommand(packageManager) {
  switch (packageManager) {
    case 'bun':
      return 'bun install';
    case 'yarn':
      return 'yarn install';
    default:
      return 'npm install';
  }
}

function getAddCommand(packageManager, packages) {
  const packageList = Array.isArray(packages) ? packages.join(' ') : packages;
  switch (packageManager) {
    case 'bun':
      return `bun add ${packageList}`;
    case 'yarn':
      return `yarn add ${packageList}`;
    default:
      return `npm install ${packageList}`;
  }
}

async function main() {
  const currentPath = process.cwd();
  const projectPath = path.join(currentPath, projectName);
  const templatePath = path.join(__dirname, '..');

  console.log('\n🚀 Welcome to Next.js App Template Generator!\n');
  console.log(`Creating a new Next.js app: ${projectName}\n`);

  // Create project directory
  if (fs.existsSync(projectPath)) {
    console.error(`❌ Directory ${projectName} already exists.`);
    process.exit(1);
  }

  // Detect and select package manager
  const detectedPM = detectPackageManager();
  console.log(`📦 Detected package manager: ${detectedPM}`);
  
  const useDifferentPM = await question(`  Use ${detectedPM} for package management? [Y/n]: `);
  let packageManager = detectedPM;
  
  if (useDifferentPM.toLowerCase() === 'n') {
    const pmOptions = [
      'bun (fastest)',
      'yarn (stable)', 
      'npm (default)'
    ];
    
    const selectedPMIndex = await createInteractiveMenu('📦 Choose your package manager:', pmOptions, 0);
    const pmMappings = ['bun', 'yarn', 'npm'];
    packageManager = pmMappings[selectedPMIndex];
  }
  
  console.log(`✅ Using ${packageManager} for package management\n`);

  // Interactive package selection
  const selectedPackages = await selectPackages();

  console.log(`\n📁 Creating project directory: ${projectPath}...`);
  fs.mkdirSync(projectPath, { recursive: true });

  // Copy template files
  console.log('📋 Copying template files...');
  copyDirectory(templatePath, projectPath);

  // Clean up template-specific files and update package.json
  await setupProject(projectPath, selectedPackages, packageManager);

  rl.close();
}

async function selectPackages() {
  console.log('🎯 Choose which packages to include in your project:\n');
  console.log('📦 Included by default: HeroUI, Tailwind CSS v4, Lucide React\n');
  
  const selections = {};
  
  // State Management
  console.log('🔄 STATE MANAGEMENT:');
  const useZustand = await question('  Include Zustand for state management? [Y/n]: ');
  selections.stateManagement = useZustand.toLowerCase() !== 'n';
  
  // Data Fetching
  console.log('\n🌐 DATA FETCHING:');
  const useReactQuery = await question('  Include TanStack Query for data fetching? [Y/n]: ');
  selections.dataFetching = useReactQuery.toLowerCase() !== 'n';
  
  // Animation
  console.log('\n✨ ANIMATIONS:');
  const useFramerMotion = await question('  Include Framer Motion for animations? [Y/n]: ');
  selections.animation = useFramerMotion.toLowerCase() !== 'n';
  
  // File Handling
  console.log('\n📁 FILE HANDLING:');
  const useFileHandling = await question('  Include file handling? (React Dropzone) [y/N]: ');
  selections.fileHandling = useFileHandling.toLowerCase() === 'y';
  
  return selections;
}

const createMultiSelectMenu = (title, options) => {
  return new Promise((resolve) => {
    let selectedIndex = 0;
    let selectedItems = new Set();
    
    const displayMenu = () => {
      console.clear();
      console.log('\n🚀 Welcome to Next.js App Template Generator!\n');
      console.log(`Creating a new Next.js app: ${projectName}\n`);
      
      console.log(title);
      console.log('(Use ↑↓ to navigate, Space to toggle, Enter to confirm)\n');
      
      options.forEach((option, index) => {
        const prefix = index === selectedIndex ? '❯' : ' ';
        const checkbox = selectedItems.has(index) ? '☑' : '☐';
        const style = index === selectedIndex ? '\x1b[36m\x1b[1m' : '\x1b[0m';
        const reset = '\x1b[0m';
        console.log(`${prefix} ${checkbox} ${style}${option}${reset}`);
      });
      
      console.log(`\n${selectedItems.size} selected • ↑↓ Navigate • Space Toggle • Enter Confirm`);
    };

    const handleKeypress = (str, key) => {
      if (key.ctrl && key.name === 'c') {
        process.exit(0);
      }

      switch (key.name) {
        case 'up':
          selectedIndex = selectedIndex > 0 ? selectedIndex - 1 : options.length - 1;
          displayMenu();
          break;
        case 'down':
          selectedIndex = selectedIndex < options.length - 1 ? selectedIndex + 1 : 0;
          displayMenu();
          break;
        case 'space':
          if (selectedItems.has(selectedIndex)) {
            selectedItems.delete(selectedIndex);
          } else {
            selectedItems.add(selectedIndex);
          }
          displayMenu();
          break;
        case 'return':
          process.stdin.removeListener('keypress', handleKeypress);
          process.stdin.setRawMode(false);
          process.stdin.resume();
          resolve(Array.from(selectedItems));
          break;
      }
    };

    process.stdin.setRawMode(true);
    process.stdin.resume();
    process.stdin.setEncoding('utf8');
    process.stdin.on('keypress', handleKeypress);

    displayMenu();
  });
};


async function setupProject(projectPath, selectedPackages, packageManager) {
  console.log('🧹 Cleaning up template files...');
  
  // Clean up template-specific files
  const filesToRemove = [
    'bin',
    '.git',
    'node_modules',
    '.next',
    '.env.local',
  ];

  filesToRemove.forEach(file => {
    const filePath = path.join(projectPath, file);
    if (fs.existsSync(filePath)) {
      fs.rmSync(filePath, { recursive: true, force: true });
    }
  });

  console.log('⚙️ Updating package.json...');
  
  // Update package.json with selected packages
  const packageJsonPath = path.join(projectPath, 'package.json');
  const packageJson = JSON.parse(fs.readFileSync(packageJsonPath, 'utf8'));

  // Base package.json updates
  packageJson.name = projectName;
  packageJson.version = '0.1.0';
  packageJson.private = true;
  delete packageJson.bin;
  delete packageJson.keywords;
  delete packageJson.repository;
  delete packageJson.bugs;
  delete packageJson.homepage;
  packageJson.description = `A Next.js application: ${projectName}`;
  packageJson.author = 'Your Name <your.email@example.com>';

  // Remove packages the user did not select
  Object.entries(OPTIONAL_PACKAGES).forEach(([category, packages]) => {
    if (selectedPackages[category]) return;
    packages.forEach((pkg) => {
      delete packageJson.dependencies[pkg];
      delete packageJson.devDependencies[pkg];
    });
  });

  fs.writeFileSync(packageJsonPath, JSON.stringify(packageJson, null, 2));

  // Clean up unused components and files based on selections
  cleanupUnusedFiles(projectPath, selectedPackages);

  console.log(`📦 Installing dependencies with ${packageManager}...`);
  process.chdir(projectPath);

  try {
    const installCmd = getInstallCommand(packageManager);
    execSync(installCmd, { stdio: 'inherit' });
  } catch (error) {
    console.error(`⚠️  Failed to install dependencies. Please run ${getInstallCommand(packageManager)} manually.`);
  }

  console.log(`✅ Success! Created ${projectName} at ${projectPath}`);
  console.log('');
  console.log('📋 Selected packages:');
  Object.entries(selectedPackages).forEach(([category, isSelected]) => {
    if (isSelected) {
      const packages = OPTIONAL_PACKAGES[category] || [];
      console.log(`  ✓ ${category}: ${packages.join(', ')}`);
    }
  });
  console.log('');
  console.log('🚀 Next steps:');
  console.log(`  cd ${projectName}`);
  console.log(`  ${packageManager === 'npm' ? 'npm run dev' : packageManager === 'yarn' ? 'yarn dev' : 'bun dev'}`);
  console.log('');
  console.log('Happy coding! 🎉');
}

function cleanupUnusedFiles(projectPath, selectedPackages) {
  // Charts and Sentry are no longer included in the template, so no cleanup needed

  // Remove file handling components if not selected
  if (!selectedPackages.fileHandling) {
    const filesToRemove = [
      'src/components/elements/file-dropzone.tsx',
      'src/components/base/document-viewer.tsx',
      'src/components/base/document-display-button.tsx'
    ];
    filesToRemove.forEach(file => {
      const filePath = path.join(projectPath, file);
      if (fs.existsSync(filePath)) {
        fs.unlinkSync(filePath);
      }
    });
  }
}

function copyDirectory(src, dest) {
  if (!fs.existsSync(dest)) {
    fs.mkdirSync(dest, { recursive: true });
  }

  const items = fs.readdirSync(src);

  items.forEach(item => {
    // Skip certain directories and files
    if ([
      'node_modules',
      '.git',
      '.next',
      'bin',
      '.env.local',
      'npm-debug.log*',
      'yarn-debug.log*',
      'yarn-error.log*'
    ].includes(item)) {
      return;
    }

    const srcPath = path.join(src, item);
    const destPath = path.join(dest, item);

    const stat = fs.statSync(srcPath);

    if (stat.isDirectory()) {
      copyDirectory(srcPath, destPath);
    } else {
      fs.copyFileSync(srcPath, destPath);
    }
  });
}

// Run the main function
main().catch(error => {
  console.error('❌ Error creating project:', error);
  rl.close();
  process.exit(1);
});