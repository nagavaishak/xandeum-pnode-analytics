# 🌐 Xandeum pNode Analytics Platform

<div align="center">

![Xandeum](https://img.shields.io/badge/Xandeum-pNode%20Analytics-00D9FF?style=for-the-badge)
![Next.js 15](https://img.shields.io/badge/Next.js-15-black?style=for-the-badge&logo=next.js)
![TypeScript](https://img.shields.io/badge/TypeScript-5.0-3178C6?style=for-the-badge&logo=typescript)
![Live Data](https://img.shields.io/badge/Data-🔴%20LIVE-10B981?style=for-the-badge)

### Real-time analytics dashboard with live data from Xandeum gossip network

**• [Features](#-features) • [Quick Start](#-quick-start) • [pRPC Integration](#-prpc-integration)**

**Demo Video - https://youtu.be/zUc9UT3QvYo**

</div>

---

## 🔴 Live Data Integration

This platform fetches **real-time data** directly from the Xandeum gossip network using the official `get-pods-with-stats` pRPC method.

```
┌─────────────────────────────────────────────────────────────────┐
│  🌐 LIVE FROM GOSSIP NETWORK                                    │
│                                                                 │
│  Endpoint: http://192.190.136.28:6000/rpc                       │
│  Method:   get-pods-with-stats                                  │
│  Protocol: JSON-RPC 2.0                                         │
│  Refresh:  Auto every 30 seconds                                │
└─────────────────────────────────────────────────────────────────┘
```

**Every data point shown is real:**
- ✅ 200+ real pNode pubkeys
- ✅ Real storage commitments (TB of data)
- ✅ Real uptime (days/hours)
- ✅ Real software versions
- ✅ Real online/offline status
- ✅ Real IP addresses

---

## ✨ Features

### 📊 Network Dashboard
Real-time monitoring of the entire Xandeum pNode network with:

| Feature | Description |
|---------|-------------|
| **Live Node Count** | Total nodes and online percentage |
| **Network Health** | Percentage of nodes responding |
| **Total Storage** | Aggregate storage across all nodes |
| **Average Uptime** | Network-wide uptime statistics |
| **Search & Filter** | Find nodes by pubkey or address |
| **Sort Columns** | Sort by storage, uptime, version |
| **Pagination** | Browse through 200+ nodes |

### 🧮 STOINC Calculator
Interactive earnings calculator implementing the official formula:

```
Storage Credits = N × S × P × √(stake)
Boosted Credits = Credits × Era × NFT

Era Multipliers:          NFT Multipliers:
├── Deep South: 16×       ├── Titan: 11×
├── South: 10×            ├── Dragon: 4×
├── Main: 7×              ├── Coyote: 2.5×
└── Coal: 3.5×            ├── Rabbit: 1.5×
                          └── None: 1×

Maximum Boost: 176× (Deep South + Titan)
```

### 💰 ROI Calculator
Investment analysis tool featuring:
- Break-even timeline calculation
- Hardware cost tracking
- Monthly operating costs (electricity + internet)
- Yearly profit projections
- ROI percentage calculation

---

## 🚀 Quick Start

```bash
# Clone and install
git clone https://github.com/nagavaishak/xandeum-pnode-analytics.git
cd xandeum-pnode-analytics
npm install

# Run development server
npm run dev

# Open browser
open http://localhost:3000
```

**Production build:**
```bash
npm run build
npm start
```

---

## 🔌 pRPC Integration

### API Route
The platform proxies pRPC requests through `/api/prpc` to handle CORS:

```typescript
// src/app/api/prpc/route.ts
const PRPC_ENDPOINT = 'http://192.190.136.28:6000/rpc';

// Method: get-pods-with-stats
// Returns: { pods: [...], total_count: N }
```

### Response Format
```json
{
  "result": {
    "pods": [
      {
        "pubkey": "EcTqXgB6VJStAtBZAXcjLHf5ULj41H1PFZQ17zKosbhL",
        "address": "173.212.207.32:9001",
        "is_public": true,
        "storage_committed": 340000000000,
        "storage_used": 1590,
        "storage_usage_percent": 0.00000047,
        "uptime": 297239,
        "version": "0.8.0",
        "last_seen_timestamp": 1766067075,
        "rpc_port": 6000
      }
    ],
    "total_count": 221
  }
}
```

### Curl Example
```bash
curl -X POST http://192.190.136.28:6000/rpc \
  -H "Content-Type: application/json" \
  -d '{"jsonrpc":"2.0","method":"get-pods-with-stats","id":1}'
```

---

## 📁 Project Structure

```
src/
├── app/
│   ├── api/prpc/route.ts    # pRPC proxy endpoint
│   ├── calculator/page.tsx  # STOINC Calculator
│   ├── roi/page.tsx         # ROI Calculator
│   ├── layout.tsx           # Root layout
│   └── page.tsx             # Dashboard
├── components/
│   ├── calculator/          # Calculator components
│   ├── dashboard/           # Dashboard components
│   └── layout/              # Header, Footer
└── lib/
    ├── api/client.ts        # API client
    ├── hooks/useData.ts     # React Query hooks
    ├── types/pnode.ts       # TypeScript types
    └── utils/stoinc.ts      # STOINC formula
```

---

## 🛠️ Tech Stack

| Layer | Technology |
|-------|------------|
| Framework | Next.js 15 (App Router) |
| Language | TypeScript 5 |
| Styling | Tailwind CSS 4 |
| Data Fetching | React Query |
| HTTP Client | Node.js native `http` |
| Protocol | JSON-RPC 2.0 |

---

## 🎯 Bounty Criteria Alignment

| Criteria | Weight | Implementation |
|----------|--------|----------------|
| **Functionality** | 40% | ✅ Live pRPC integration, real-time data from 200+ nodes, search, filter, sort, pagination |
| **Clarity** | 30% | ✅ Clean dark UI, clear metrics, real pubkeys displayed, version badges |
| **User Experience** | 20% | ✅ Auto-refresh, loading states, responsive design, fast performance |
| **Innovation** | 10% | ✅ STOINC Calculator with era/NFT multipliers, ROI Calculator with break-even analysis |

---

## 📋 Note on Deployment

The pRPC endpoint (`192.190.136.28:6000`) has IP-based access control. For production deployment:

1. **Local demo works** - Run on your machine to see live data
2. **Vercel/cloud deployment** - May need IP whitelisting from Xandeum team
3. **Video recording** - Recommended for submission to show live data

---

## 📚 Resources

- [Xandeum Documentation](https://docs.xandeum.network)
- [pRPC API Reference](https://docs.xandeum.network/api/pnode-rpc-prpc-reference)
- [STOINC Formula](https://docs.xandeum.network/rewards)

---

<div align="center">

**Built for Superteam Earn Bounty: Develop Analytics Platform for Xandeum pNodes**

*December 2025*

---

Made with 💙 for the Xandeum community

</div>
