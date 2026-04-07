import json
import os
from datetime import datetime

# Path to the local D-TUL database
DB_PATH = '.local_db.json'

def audit():
    print("="*60)
    print(" D-TUL CLINICAL AUDIT — LOCAL DATABASE ")
    print("="*60)

    if not os.path.exists(DB_PATH):
        print(f"Error: {DB_PATH} not found. Run a scan to initialize.")
        return

    with open(DB_PATH, 'r') as f:
        db = json.load(f)

    leads = db.get('leads', [])
    scans = db.get('scans', [])
    interactions = db.get('interactions', [])

    print(f"Entities (Leads): {len(leads)}")
    print(f"Assessments (Scans): {len(scans)}")
    print(f"Signals (Interactions): {len(interactions)}")
    print("-" * 60)

    # 1. Lead Summary
    if leads:
        print("\n[IDENTIFIED LEADS]")
        for l in leads:
            print(f"- {l['id']} ({l.get('organization', 'N/A')}) | Active: {l['lastActive']}")

    # 2. Hybrid JSONB Scan Audit
    if scans:
        print("\n[DETAILED SCAN MAPPING (JSONB)]")
        for s in scans:
            print(f"\nID: {s['id'][:8]}... | Instrument: {s['instrument'].upper()}")
            print(f"Score: {s['score']} | Exposure: ${s['exposure']:,.2f}")
            print(f"UID: {s.get('uid', 'ANONYMOUS')}")
            
            # Print the internal "JS Map" data
            js_data = s.get('data', {})
            print(f"Pure JS Mapping Details:")
            for k, v in js_data.items():
                if isinstance(v, dict):
                    print(f"  > {k}: {len(v)} entries")
                else:
                    print(f"  > {k}: {v}")

    # 3. Interaction Pulse
    if interactions:
        print("\n[BEHAVIORAL SIGNAL PULSE]")
        rage_clicks = [i for i in interactions if i['ev'] == 'click' and i.get('meta', {}).get('type') == 'rage']
        high_scroll = [i for i in interactions if i['ev'] == 'scroll' and i.get('meta', {}).get('depth', 0) > 80]
        
        print(f"High-Entropy Events: {len(rage_clicks) + len(high_scroll)}")
        print(f"Rage Clicks Detected: {len(rage_clicks)}")
        print(f"High-Depth Reading (>80%): {len(high_scroll)}")

    print("\n" + "="*60)
    print(f" AUDIT COMPLETE | {datetime.now().strftime('%Y-%m-%d %H:%M:%S')} ")
    print("="*60)

if __name__ == '__main__':
    audit()
