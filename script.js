const https = require('https');

/**
 * Calls the Zoho Creator migration API for a specific range of records.
 * @param {number} start The starting index for the migration.
 * @param {number} end The ending index for the migration.
 * @param {string} publicKey The public key for authentication.
 * @returns {Promise<object>} A promise that resolves with the API response or rejects with an error.
 */
function callMigrationAPI(start, end, publicKey) {
  const data = JSON.stringify({
    s: start,
    e: end
  });

  const options = {
    hostname: 'www.zohoapis.com',
    path: `/creator/custom/flyingcolourbusinesssetups/migrationAutomation?publickey=${publicKey}`,
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      'Content-Length': data.length,
    }
  };

  return new Promise((resolve, reject) => {
    const req = https.request(options, (res) => {
      let responseData = '';
      res.on('data', (chunk) => {
        responseData += chunk;
      });

      res.on('end', () => {
        if (res.statusCode >= 200 && res.statusCode < 300) {
          try {
            const parsedData = JSON.parse(responseData);
            console.log(`API call with s:${start}, e:${end} succeeded.`);
            console.log('Response:', parsedData);
            resolve(parsedData);
          } catch (error) {
            reject(new Error(`Failed to parse response: ${error.message}`));
          }
        } else {
          reject(new Error(`Request failed with status code ${res.statusCode}: ${responseData}`));
        }
      });
    });

    req.on('error', (e) => {
      reject(e);
    });

    req.write(data);
    req.end();
  });
}

/**
 * Runs the migration process in a continuous loop.
 */
async function runMigration() {
  const publicKey = '2vwv6n1kCqd1U1u0D9Yquywuz';
  let start = 60000;
  const batchSize = 500;
  let running = true;

  console.log('Starting continuous migration from record 1000...');

  while (running) {
    let end = start + batchSize;
    try {
      const response = await callMigrationAPI(start, end, publicKey);
      const result = response.result;
      
      // The loop will stop if the result is "Done", null, or empty.
      // The function snippet indicates it returns "Done" or an error.
      if (!result || result.toString() === 'Done') {
        console.log('Migration function returned "Done" or an empty result. Stopping.');
        running = false;
      } else {
        // Increment the starting point for the next batch
        start = end;
      }
    } catch (e) {
      console.error('Migration process failed with an error. Stopping.');
      console.error(e.message);
      running = false;
    }
  }

  console.log('Migration process completed or terminated.');
}

runMigration();