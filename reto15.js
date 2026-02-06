function drawTable(data, sortBy) {
  const keys = Object.keys(data[0]);

  // Ordenar si viene sortBy
  if (sortBy) {
    data = [...data].sort((a, b) => {
      const valA = a[sortBy];
      const valB = b[sortBy];

      if (typeof valA === 'number') {
        return valA - valB;
      }

      return String(valA).localeCompare(String(valB));
    });
  }

  // Cabeceras A, B, C...
  const headers = keys.map((_, i) =>
    String.fromCharCode(65 + i)
  );

  const widths = keys.map((key, i) => {
    const values = data.map(row => String(row[key]));
    return Math.max(headers[i].length, ...values.map(v => v.length));
  });

  const separator =
    '+' + widths.map(w => '-'.repeat(w + 2)).join('+') + '+';

  const createRow = values =>
    '| ' +
    values
      .map((val, i) => String(val).padEnd(widths[i]))
      .join(' | ') +
    ' |';

  const headerRow = createRow(headers);
  const dataRows = data.map(row =>
    createRow(keys.map(k => row[k]))
  );

  return [
    separator,
    headerRow,
    separator,
    ...dataRows,
    separator
  ].join('\n');
}