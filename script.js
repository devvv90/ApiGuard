async function validateAPI() {
  const apiUrl = document.getElementById("apiUrl").value.trim();
  const method = document.getElementById("method").value;
  const expectedStatus = Number(document.getElementById("expectedStatus").value);
  const expectedKeysInput = document.getElementById("expectedKeys").value.trim();
  const resultDiv = document.getElementById("result");

  resultDiv.style.display = "block";
  resultDiv.innerHTML = "<p>Testing API... Please wait.</p>";

  if (apiUrl === "") {
    resultDiv.innerHTML = "<p class='fail'>Please enter an API URL.</p>";
    return;
  }

  try {
    const startTime = performance.now();

    const response = await fetch(apiUrl, {
      method: method
    });

    const endTime = performance.now();
    const responseTime = Math.round(endTime - startTime);

    const actualStatus = response.status;
    const statusPassed = actualStatus === expectedStatus;

    let data;

    try {
      data = await response.json();
    } catch (error) {
      data = { message: "Response is not valid JSON" };
    }

    let keyValidationHTML = "";

    if (expectedKeysInput !== "") {
      const expectedKeys = expectedKeysInput.split(",").map(key => key.trim());

      keyValidationHTML += "<h3>JSON Key Validation</h3>";

      expectedKeys.forEach(key => {
        if (data.hasOwnProperty(key)) {
          keyValidationHTML += `<p class="pass">PASS: Key '${key}' is present</p>`;
        } else {
          keyValidationHTML += `<p class="fail">FAIL: Key '${key}' is missing</p>`;
        }
      });
    }

    resultDiv.innerHTML = `
      <h2>Test Result</h2>

      <p><strong>API URL:</strong> ${apiUrl}</p>
      <p><strong>Request Method:</strong> ${method}</p>
      <p><strong>Actual Status Code:</strong> ${actualStatus}</p>
      <p><strong>Expected Status Code:</strong> ${expectedStatus}</p>

      <p>
        <strong>Status Code Test:</strong>
        <span class="${statusPassed ? "pass" : "fail"}">
          ${statusPassed ? "PASS" : "FAIL"}
        </span>
      </p>

      <p><strong>Response Time:</strong> ${responseTime} ms</p>

      ${keyValidationHTML}

      <h3>API Response</h3>
      <pre>${JSON.stringify(data, null, 2)}</pre>
    `;

  } catch (error) {
    resultDiv.innerHTML = `
      <h2 class="fail">API Test Failed</h2>
      <p><strong>Error:</strong> ${error.message}</p>
      <p>This may happen due to invalid URL, network issue, or CORS restriction.</p>
    `;
  }
}