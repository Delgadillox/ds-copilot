#!/usr/bin/env node
import { Command } from 'commander';
import { hello } from '@delgadillox/ds-lib';

const program = new Command();
program
  .name('ds-copilot')
  .description('Recommend data structures and show examples')
  .version('0.0.1');

program
  .command('ping')
  .description('Quick check')
  .action(() => {
    console.log(hello());
  });

program.parse();
