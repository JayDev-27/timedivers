"""Recompute distances and the case paths after editing the measured street graph."""
from collections import defaultdict
from heapq import heappush, heappop
from pathlib import Path
import math
import json

path = Path(__file__).resolve().parents[1] / "plan" / "data" / "district.json"


def refresh(data):
    places = {p["id"]: tuple(p["at"]) for p in data["places"]}
    graph = defaultdict(list)
    for e in data["edges"]:
        u, v = tuple(e["a"]), tuple(e["b"])
        meters = math.dist(u, v)
        e["meters"] = round(meters, 3)
        stair = data["streets"][e["road"]]["kind"] == "stairs"
        graph[u].append((v, meters, stair))
        graph[v].append((u, meters, stair))

    def search(start, end, allow_steps):
        a, b = places[start], places[end]
        costs, parents, queue = {a: 0}, {}, [(0, a)]
        while queue:
            cost, u = heappop(queue)
            if costs[u] < cost:
                continue
            if u == b:
                points = [u]
                while points[-1] != a:
                    points.append(parents[points[-1]])
                return cost, list(reversed(points))
            for v, length, steps in graph[u]:
                if steps and not allow_steps:
                    continue
                if cost + length + 1e-9 < costs.get(v, math.inf):
                    costs[v], parents[v] = cost + length, u
                    heappush(queue, (cost + length, v))
        raise ValueError(f"Route missing from {start} to {end}")

    for i, case in data["routes"].items():
        for route, steps in ((case, True), (case["accessible"], False)):
            route["points"] = []
            total = 0
            for leg in route["legs"]:
                distance, line = search(leg["start"], leg["end"], steps)
                total += distance
                leg.update(meters=round(distance, 1), points=line)
                route["points"].extend(line[1:] if route["points"] else line)
            route.update(meters=round(total, 1), walkSeconds=round(total / 2.52), jogSeconds=round(total / 5.36))
        print(i, case["meters"], case["accessible"]["meters"])


if __name__ == "__main__":
    district = json.loads(path.read_text(encoding="utf-8"))
    refresh(district)
    path.write_text(json.dumps(district, indent=2, ensure_ascii=False) + "\n", encoding="utf-8")

