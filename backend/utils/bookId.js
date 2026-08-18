const generateBookId = (collegeId, bookCode, copyNo) => {
    const college = String(collegeId).padStart(3,"0");
    const book = String(bookCode).padStart(3,"0");
    const copy = String(copyNo).padStart(3,"0");

    return `${college}-${book}-${copy}`;
}

module.exports = generateBookId;