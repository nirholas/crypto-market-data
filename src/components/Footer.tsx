/**
 * Crypto Market Data
 * https://github.com/nirholas/crypto-market-data
 */

import { Github, Twitter, Globe2 } from 'lucide-react';

const REPO_URL = 'https://github.com/nirholas/crypto-market-data';

export default function Footer() {
  return (
    <footer className="bg-gray-900 text-gray-200 pt-12 pb-24 md:pb-8 mt-16" role="contentinfo">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div>
            <div className="flex items-center space-x-2 mb-3">
              <div className="p-2 bg-gradient-to-br from-primary-500 to-secondary-500 rounded-lg" aria-hidden="true">
                <Globe2 className="w-5 h-5 text-white" />
              </div>
              <span className="font-bold text-lg md:text-xl">Crypto Market Data</span>
            </div>
            <p className="text-gray-400 text-sm leading-relaxed">
              A live dashboard of cryptocurrency prices, DeFi protocol TVL, yield pools and chain TVL,
              built on the public CoinGecko and DeFiLlama APIs.
            </p>
          </div>

          <nav aria-label="Project links">
            <h3 className="font-semibold mb-3 text-sm md:text-base">Project</h3>
            <ul className="space-y-2 text-sm text-gray-300">
              <li>
                <a href={REPO_URL} className="hover:text-white py-1 inline-block" target="_blank" rel="noopener noreferrer">
                  Source code on GitHub
                </a>
              </li>
              <li>
                <a href={`${REPO_URL}/tree/main/mcp-server#readme`} className="hover:text-white py-1 inline-block" target="_blank" rel="noopener noreferrer">
                  MCP server for AI assistants
                </a>
              </li>
              <li>
                <a href={`${REPO_URL}/issues`} className="hover:text-white py-1 inline-block" target="_blank" rel="noopener noreferrer">
                  Report an issue
                </a>
              </li>
            </ul>
          </nav>

          <nav aria-label="Data sources">
            <h3 className="font-semibold mb-3 text-sm md:text-base">Data sources</h3>
            <ul className="space-y-2 text-sm text-gray-300">
              <li>
                <a href="https://www.coingecko.com" className="hover:text-white py-1 inline-block" target="_blank" rel="noopener noreferrer">
                  CoinGecko (prices and market data)
                </a>
              </li>
              <li>
                <a href="https://defillama.com" className="hover:text-white py-1 inline-block" target="_blank" rel="noopener noreferrer">
                  DeFiLlama (TVL and yields)
                </a>
              </li>
            </ul>
          </nav>
        </div>

        <div className="border-t border-gray-800 mt-8 pt-4 flex flex-col md:flex-row items-center justify-between text-sm text-gray-500 text-center md:text-left">
          <span>&copy; {new Date().getFullYear()} Crypto Market Data. All rights reserved.</span>
          <div className="flex space-x-3 mt-3 md:mt-0 text-gray-300">
            <a
              href={REPO_URL}
              className="hover:text-white p-2 touch-target"
              aria-label="Crypto Market Data on GitHub (opens in new tab)"
              target="_blank"
              rel="noopener noreferrer"
            >
              <Github className="w-5 h-5" aria-hidden="true" />
            </a>
            <a
              href="https://x.com/nichxbt"
              className="hover:text-white p-2 touch-target"
              aria-label="Author on X (opens in new tab)"
              target="_blank"
              rel="noopener noreferrer"
            >
              <Twitter className="w-5 h-5" aria-hidden="true" />
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
