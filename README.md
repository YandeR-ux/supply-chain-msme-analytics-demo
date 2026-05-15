# SupplyLens MSME Analytics Demo

A sample open-source static website for a supply chain analytics BI product aimed at MSME businesses. The layout is inspired by conversion-focused SaaS/mobile-app websites like Biz Analyst, adapted for supply chain dashboards.

## What is included

- Landing page for an MSME supply chain analytics product
- Sample dashboard with dummy data
- Inventory, procurement, vendor and dispatch charts
- Responsive HTML/CSS/JavaScript
- Chart.js visualizations via CDN
- Ready for GitHub Pages deployment

## Open-source technologies

- HTML5
- CSS3
- Vanilla JavaScript
- [Chart.js](https://www.chartjs.org/) via jsDelivr CDN
- GitHub Pages for hosting

## Local preview

```bash
python3 -m http.server 8080
# open http://localhost:8080
```

## Notes

This is a front-end sample only. The data is synthetic and stored in `script.js`. For a production BI product, connect the charts to a backend API, warehouse, or CSV/Excel ingestion pipeline.
