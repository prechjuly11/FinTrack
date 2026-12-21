// ==========================================
// CSV COLUMN HEADERS
// ==========================================

export const headers = [
    "category_id",
    "type",
    "amount",
    "currency",
    "transaction_date",
    "description"
];


// ==========================================
// PARSE CSV FILE
// ==========================================

export function parseCSV(text) {
    const rows = [];

    let row = [];
    let field = "";
    let quoted = false;
    let closed = false;


    // Remove the optional UTF-8 byte order mark.

    text = text.replace(/^\uFEFF/, "");


    // Finish the current field.

    function endField() {
        row.push(field);

        field = "";
        closed = false;
    }


    // Finish the current row.

    function endRow() {
        endField();

        if (row.some((value) => value !== "")) {
            rows.push(row);
        }

        row = [];
    }


    // Read the CSV character by character.

    for (let i = 0; i < text.length; i++) {

        const character = text[i];


        // Handle quoted fields.

        if (quoted) {

            if (character === '"') {

                if (text[i + 1] === '"') {

                    field += '"';

                    i++;

                } else {

                    quoted = false;
                    closed = true;

                }

            } else {

                field += character;

            }

            continue;
        }


        // Handle column separators.

        if (character === ",") {
            endField();

            continue;
        }


        // Handle row separators.

        if (
            character === "\n" ||
            character === "\r"
        ) {

            if (
                character === "\r" &&
                text[i + 1] === "\n"
            ) {
                i++;
            }

            endRow();

            continue;
        }


        // Reject unexpected text after quoted fields.

        if (closed) {
            throw new Error(
                "Unexpected text after a quoted CSV field."
            );
        }


        // Begin a quoted field.

        if (character === '"') {

            if (field !== "") {
                throw new Error(
                    "Unexpected quote in CSV field."
                );
            }

            quoted = true;

            continue;
        }


        // Add the character to the current field.

        field += character;
    }


    // Reject unclosed quoted fields.

    if (quoted) {
        throw new Error(
            "Unclosed CSV quote."
        );
    }


    // Finish the final row.

    if (field || row.length || closed) {
        endRow();
    }


    // Validate the CSV headers.

    if (
        !rows.length ||
        rows[0].length !== headers.length ||
        headers.some(
            (header, index) =>
                rows[0][index].trim() !== header
        )
    ) {
        throw new Error(
            "CSV headers must match the template."
        );
    }


    // Remove the header row.

    const values = rows.slice(1);


    // Validate the number of transactions.

    if (
        !values.length ||
        values.length > 500
    ) {
        throw new Error(
            "Import 1–500 transactions at a time."
        );
    }


    // Convert CSV rows into JavaScript objects.

    return values.map((row, index) => {

        if (row.length !== headers.length) {
            throw new Error(
                `CSV row ${index + 2} has the wrong number of columns.`
            );
        }

        return Object.fromEntries(
            headers.map(
                (header, columnIndex) => [
                    header,
                    row[columnIndex]
                ]
            )
        );
    });
}


// ==========================================
// FORMAT AND PROTECT CSV CELLS
// ==========================================

function cell(value) {
    let text = String(value ?? "");


    // Prevent spreadsheet formula injection.

    if (
        /^[\s]*[=+\-@]/.test(text) ||
        /^[\t\r\n]/.test(text)
    ) {
        text = "'" + text;
    }


    // Escape double quotation marks.

    return '"' + text.replaceAll('"', '""') + '"';
}


// ==========================================
// GENERATE CSV CONTENT
// ==========================================

export function makeCSV(rows) {
    const headerRow = headers.join(",");

    const dataRows = rows.map(
        (row) => headers.map(
            (header) => cell(row[header])
        ).join(",")
    );

    return (
        headerRow +
        "\r\n" +
        dataRows.join("\r\n")
    );
}


// ==========================================
// DOWNLOAD CSV FILE
// ==========================================

export function downloadCSV(filename, rows) {

    // Create the CSV file.

    const blob = new Blob(
        [
            "\uFEFF",
            makeCSV(rows)
        ],
        {
            type: "text/csv;charset=utf-8"
        }
    );


    // Create a temporary download URL.

    const url = URL.createObjectURL(blob);


    // Create a temporary download link.

    const link = document.createElement("a");

    link.href = url;

    link.download = filename;

    document.body.appendChild(link);


    // Trigger the file download.

    link.click();

    link.remove();


    // Release the temporary URL.

    setTimeout(() => {
        URL.revokeObjectURL(url);
    }, 1000);
}