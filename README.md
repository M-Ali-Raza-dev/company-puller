# company-puller

Derive a company name from the website or work-email domain (skips free providers like gmail.com).

## Install

```bash
npm install
```

## Usage

```bash
node index.js input.csv output.csv
```

Reads the `website` column first, falling back to the domain part of `email`. Writes `company_pulled`.

## License

MIT