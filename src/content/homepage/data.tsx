export const content = {
  hero: {
    title: `Dedicated execution for every rule-heavy app`,
    text: `A production stack on Celestia for teams building systems that need deterministic processing, policy controls, and always-on operations without being a tenant on shared chains.`,
    cta: [
      {
        href: 'https://docs.ev.xyz',
        text: 'Start Building',
        variant: 'primary'
      },
      {
        href: '/#architecture',
        text: 'View Architecture',
        variant: 'outline'
      }
    ]
  },
  logoSection: {
    title: 'Case Studies',
    logos: [
      {
        src: '/logos/collect.svg',
        alt: 'Collect',
        href: 'https://drive.google.com/file/d/1ouTiEgSQfRDGZDUeWRr7nDlpR24JpMJ4/preview'
      },
      {
        src: '/logos/xo.svg',
        alt: 'XO Market',
        href: 'https://drive.google.com/file/d/1xFs25gTqWMiqTqmFyvDHDqBHImEkmsKb/preview'
      }
    ]
  },
  valuePropSection: {
    subtitle: 'Value Prop',
    title: 'Evolve Stack',
    features: [
      {
        title: 'Fast Blocks, Predictable Execution',
        text: 'Tune block times and throughput for workloads that require snappy UX and consistent inclusion.'
      },
      {
        title: 'Custom Rules & Policy Hooks',
        text: 'Implement permissions, sequencing policy, fees, and workflow enforcement (receipts, limits, exceptions).'
      },
      {
        title: 'Production Operations',
        text: 'Observability, upgrades, incident playbooks, and clear failure domains.'
      },
      {
        title: 'Celestia-Native Scale',
        text: 'Scale via Celestia DA; add private blockspace patterns when workflows require controlled visibility.'
      }
    ]
  },
  architectureSection: {
    title: 'How Evolve Works',
    subtitle: 'The Architecture',
    codeblocks: {
      text: 'bash# Initialize your sovereign network',
      badge: 'ev-node',
      code: `init my-market-chain --chain-id market-1`,
      child: {
        text: '# Plug in Celestia DA',
        badge: 'ev-node',
        code: `config da --provider celestia --namespace my-market`,
        child: {
          text: '# Launch',
          badge: 'ev-node',
          code: `start`
        }
      }
    },
    layers: [
      {
        layername: '# TOP',
        title: 'Your Application',
        text: '(agent commerce, settlement engines, confidential workflows, 24/7 ops)'
      },
      {
        layername: '# MIDDLE',
        title: 'Evolve Stack',
        text: '',
        badges: [
          {
            title: 'ev-node',
            variant: 'primary'
          },
          {
            title: 'ev-abci',
            variant: 'secondary'
          },
          {
            title: 'ev-reth',
            variant: 'tertiary'
          }
        ]
      },
      {
        layername: '# BOTTOM',
        title: 'Celestia DA',
        text: '(1Tb/s Data Availability)'
      }
    ]
  },
  useCasesSection: {
    title: 'Reference Architectures',
    subtitle: 'Use Cases',
    stats: [
      {
        title: 'Powered Chains',
        text: '24/7',
        icon: (
          <svg
            xmlns="http://www.w3.org/2000/svg"
            width="40"
            height="40"
            viewBox="0 0 40 40"
            fill="none">
            <path
              d="M6.54808 8.21497L8.90521 10.5721C6.49234 12.9849 4.99996 16.3183 4.99996 20.0002C4.99996 23.682 6.49234 27.0154 8.90521 29.4282L6.54808 31.7854C3.53204 28.7694 1.66663 24.6027 1.66663 20.0002C1.66663 15.3977 3.53204 11.231 6.54808 8.21497ZM33.4518 8.21497C36.468 11.231 38.3333 15.3977 38.3333 20.0002C38.3333 24.6027 36.468 28.7694 33.4518 31.7854L31.0948 29.4282C33.5076 27.0154 35 23.682 35 20.0002C35 16.3191 33.5083 12.9865 31.0965 10.5737L33.4518 8.21497ZM21.6666 8.3335V18.3335H26.6666L18.3333 31.6669V21.6669H13.3333L21.6666 8.3335ZM11.2622 12.9291L13.6192 15.2861C12.4128 16.4925 11.6666 18.1592 11.6666 20.0002C11.6666 21.841 12.4128 23.5077 13.6192 24.7142L11.2622 27.0712C9.45258 25.2615 8.33329 22.7615 8.33329 20.0002C8.33329 17.2387 9.45258 14.7387 11.2622 12.9291ZM28.7393 12.9307C30.548 14.7402 31.6666 17.2395 31.6666 20.0002C31.6666 22.7615 30.5473 25.2615 28.7376 27.0712L26.3806 24.7142C27.5871 23.5077 28.3333 21.841 28.3333 20.0002C28.3333 18.16 27.5878 16.4941 26.3823 15.2878L28.7393 12.9307Z"
              fill="black"
            />
          </svg>
        )
      },
      {
        title: 'Uptime',
        text: '99.99%',
        icon: (
          <svg
            xmlns="http://www.w3.org/2000/svg"
            width="40"
            height="40"
            viewBox="0 0 40 40"
            fill="none">
            <path
              d="M25.1937 9.79325L35 5.87235V33.3333H5V7.20535L15.1953 3.12659L25.1937 9.79325ZM8.33333 9.46122V20.389L14.7998 16.5104L24.9463 19.8925L31.6667 17.2038V10.7942L24.8047 13.54L14.8047 6.8717L8.33333 9.46122Z"
              fill="black"
            />
          </svg>
        )
      }
    ],
    cta: {
      href: 'https://docs.ev.xyz',
      text: 'Learn More'
    },
    boxes: [
      {
        title: 'Agent Payments Runtime (x402)',
        text: 'Permissions, spend limits, receipts, and metering built for machine-to-machine payments and auditability.',
        animation: {
          src: '/animations/evolve_site_animations.riv',
          artboard: 'REF_01_COMP',
          stateMachine: 'State Machine 1',
          viewModelName: 'ViewModel1'
        }
      },
      {
        title: 'Stablecoin Ops Engine',
        text: 'Routing + approvals + receipts + “repair” workflows + finance-ready exports so operators don’t have to “pick a chain.”',
        animation: {
          src: '/animations/evolve_site_animations.riv',
          artboard: 'REF_02_COMP',
          stateMachine: 'State Machine 1',
          viewModelName: 'ViewModel1'
        }
      },
      {
        title: 'Always-On Settlement & Collateral',
        text: 'Deterministic processing for 24/7 ops: status tracking, exception handling, and reporting exports.',
        animation: {
          src: '/animations/evolve_site_animations.riv',
          artboard: 'REF_03_COMP',
          stateMachine: 'State Machine 1',
          viewModelName: 'ViewModel1'
        }
      },
      {
        title: 'Confidential Workflows (Selective Disclosure)',
        text: 'Controlled visibility patterns (who can see what) with audit access without requiring full anonymity.',
        animation: {
          src: '/animations/evolve_site_animations.riv',
          artboard: 'REF_04_COMP',
          stateMachine: 'State Machine 1',
          viewModelName: 'ViewModel1'
        }
      }
    ]
  },
  comparisonSection: {
    title: 'When Evolve is the right tool',
    subtitle: 'Comparison',
    text: `If your application needs fast blocks + custom policy + always-on ops, a dedicated execution environment is usually the right architecture.`,
    datatable: {
      columns: [
        {
          title: 'Feature',
          rows: [
            'Fast blocks / responsive UX',
            'Custom rules (permissions, spend limits, receipts)',
            'Deterministic processing (sequencing you can rely on)',
            'Always-on reliability (ops + failure isolation)',
            'Predictable costs under load'
          ]
        },
        {
          title: 'Shared Chains',
          rows: [
            'Fixed by network',
            'App-level only',
            'Network-defined',
            'Shared blast radius',
            'Congestion-driven'
          ]
        },
        {
          title: 'Hosted Rollups',
          rows: [
            'Limited control',
            'Partial',
            'Limited',
            'Provider-dependent',
            'L1/stack-dependent'
          ]
        },
        {
          title: 'Evolve',
          icon: (
            <svg
              xmlns="http://www.w3.org/2000/svg"
              width="25"
              height="25"
              viewBox="0 0 25 25"
              fill="none">
              <path
                d="M4.42676 11.0769H0V15.5354H8.73071V24.3243H13.1597V19.868C13.1597 15.0128 9.24985 11.0769 4.42676 11.0769ZM1.12439 16.6079H0V21.0664H3.23638V24.3243H7.6654V23.1924C7.6654 19.5559 4.7369 16.6079 1.12439 16.6079ZM8.79245 5.53059H0V9.98909H14.2403V24.3243H18.6694V15.4732C18.6694 9.98207 14.2473 5.53059 8.79245 5.53059ZM14.2865 0H0V4.4585H19.7344V24.3243H24.1634V9.94266C24.1634 4.45147 19.7413 0 14.2865 0Z"
                fill="black"
              />
            </svg>
          ),
          rows: [
            'Tune to your workload',
            'First-class policy hooks',
            'Configurable sequencing',
            'Dedicated execution = clear failure domain',
            'Predictable within your environment'
          ]
        }
      ]
    }
  },
  ecosytemSection: {
    title: 'Build with Evolve',
    subtitle: 'Developer Ecosystem',
    text: `Start a chain, connect Celestia DA, and ship a production-ready execution environment.`,
    rows: [
      {
        title: 'ev-node',
        text: 'The core engine. Boot your network in minutes.'
      },
      {
        title: 'ev-reth',
        text: 'Lightning-fast EVM implementation.'
      },
      {
        title: 'ev-rs',
        text: 'Rust SDK for custom execution logic.'
      },
      {
        title: 'ev-abci',
        text: 'Compatibility layer for Cosmos SDK execution environment.'
      }
    ],
    cta: [
      {
        href: 'https://docs.ev.xyz',
        text: 'Read the docs',
        target: '_blank'
      },
      {
        href: 'https://docs.ev.xyz',
        text: 'View Reference Architectures',
        target: '_blank'
      },
      {
        href: 'mailto:alex@binary.builders',
        text: 'Talk to the Team',
        target: '_blank'
      }
    ],
    deploy: {
      title: 'Build dedicated execution that runs in production.',
      text: 'Fast blocks, custom rules, and always-on operations',
      cta: {
        href: 'https://docs.ev.xyz',
        text: 'Deploy Now',
        target: '_blank'
      },
      socials: [
        {
          href: 'https://github.com/celestiaorg/ev-node',
          text: 'GitHub',
          target: '_blank',
          icon: (
            <svg
              xmlns="http://www.w3.org/2000/svg"
              width="17"
              height="17"
              viewBox="0 0 17 17"
              fill="none">
              <path
                d="M8.33335 0C3.72917 0 0 3.72917 0 8.33333C0 12.0208 2.38542 15.1354 5.69792 16.2396C6.11458 16.3125 6.27083 16.0625 6.27083 15.8437C6.27083 15.6458 6.26042 14.9896 6.26042 14.2917C4.16667 14.6771 3.625 13.7812 3.45833 13.3125C3.36458 13.0729 2.95833 12.3333 2.60417 12.1354C2.3125 11.9792 1.89583 11.5937 2.59375 11.5833C3.25 11.5729 3.71875 12.1875 3.875 12.4375C4.625 13.6979 5.82292 13.3437 6.30208 13.125C6.375 12.5833 6.59375 12.2187 6.83335 12.0104C4.97917 11.8021 3.04167 11.0833 3.04167 7.89583C3.04167 6.98958 3.36458 6.23958 3.89583 5.65625C3.8125 5.44792 3.52083 4.59375 3.97917 3.44792C3.97917 3.44792 4.67708 3.22917 6.27083 4.30208C6.93752 4.11458 7.64585 4.02083 8.35418 4.02083C9.06252 4.02083 9.77085 4.11458 10.4375 4.30208C12.0313 3.21875 12.7292 3.44792 12.7292 3.44792C13.1875 4.59375 12.8959 5.44792 12.8125 5.65625C13.3438 6.23958 13.6667 6.97917 13.6667 7.89583C13.6667 11.0937 11.7188 11.8021 9.8646 12.0104C10.1667 12.2708 10.4271 12.7708 10.4271 13.5521C10.4271 14.6667 10.4167 15.5625 10.4167 15.8437C10.4167 16.0625 10.5729 16.3229 10.9896 16.2396C14.3817 15.0944 16.6658 11.9136 16.6667 8.33333C16.6667 3.72917 12.9375 0 8.33335 0Z"
                fill="white"
              />
            </svg>
          )
        },
        {
          href: 'https://docs.ev.xyz',
          text: 'Docs',
          target: '_blank',
          icon: (
            <svg
              xmlns="http://www.w3.org/2000/svg"
              width="17"
              height="17"
              viewBox="0 0 17 17"
              fill="none">
              <path
                d="M5 1.66667L2.5 0L0 1.66667V14.1667C0 15.5474 1.11929 16.6667 2.5 16.6667H14.1667C15.5474 16.6667 16.6667 15.5474 16.6667 14.1667V11.6667H15V1.66667L12.5 0L10 1.66667L7.5 0L5 1.66667ZM13.3333 11.6667H3.33333V14.1667C3.33333 14.6269 2.96023 15 2.5 15C2.03977 15 1.66667 14.6269 1.66667 14.1667V2.55864L2.5 2.00308L5 3.66975L7.5 2.00308L10 3.66975L12.5 2.00308L13.3333 2.55864V11.6667ZM14.1667 15H4.85774C4.94987 14.7393 5 14.4588 5 14.1667V13.3333H15V14.1667C15 14.6269 14.6269 15 14.1667 15Z"
                fill="white"
              />
            </svg>
          )
        },
        {
          href: 'https://x.com/ev_stack',
          text: 'X/Twitter',
          target: '_blank',
          icon: (
            <svg
              xmlns="http://www.w3.org/2000/svg"
              width="18"
              height="15"
              viewBox="0 0 18 15"
              fill="none">
              <path
                d="M7.28192 9.70917L11.25 15H17.0833L10.5348 6.26858L15.984 0H13.7757L9.51192 4.90482L5.83333 0H0L6.25905 8.34542L0.474292 15H2.68264L7.28192 9.70917ZM12.0833 13.3333L3.33333 1.66667H5L13.75 13.3333H12.0833Z"
                fill="white"
              />
            </svg>
          )
        },
        {
          href: 'mailto:alex@binary.builders',
          text: 'Contact',
          target: '_blank',
          icon: (
            <svg
              xmlns="http://www.w3.org/2000/svg"
              width="19"
              height="18"
              viewBox="0 0 19 18"
              fill="none">
              <path
                d="M15.5945 5.94009L15.389 6.41149C15.2387 6.7566 14.7613 6.7566 14.6109 6.41149L14.4055 5.94009C14.0393 5.09956 13.3796 4.43034 12.5564 4.06423L11.9233 3.78268C11.5811 3.63044 11.5811 3.13234 11.9233 2.9801L12.521 2.71428C13.3653 2.33876 14.0368 1.64478 14.3968 0.775692L14.6078 0.266276C14.7548 -0.0887585 15.2452 -0.0887585 15.3922 0.266276L15.6032 0.775692C15.9632 1.64478 16.6347 2.33876 17.479 2.71428L18.0766 2.9801C18.4189 3.13234 18.4189 3.63044 18.0766 3.78268L17.4436 4.06423C16.6204 4.43034 15.9608 5.09956 15.5945 5.94009ZM6.66667 1.66667H10V3.33333H6.66667C3.90524 3.33333 1.66667 5.57191 1.66667 8.33333C1.66667 11.3417 3.7184 13.3047 8.33333 15.3998V13.3333H10C12.7614 13.3333 15 11.0947 15 8.33333H16.6667C16.6667 12.0152 13.6819 15 10 15V17.9167C5.83333 16.25 0 13.75 0 8.33333C0 4.65143 2.98477 1.66667 6.66667 1.66667Z"
                fill="white"
              />
            </svg>
          )
        }
      ]
    },
    copyright: '© 2026 Evolve / All Right Reserved',
    links: [
      {
        href: '/privacy-policy',
        text: 'Privacy Policy',
        target: '_self'
      },
      {
        href: '/terms-and-conditions',
        text: 'Terms of Service',
        target: '_self'
      }
    ]
  }
}
