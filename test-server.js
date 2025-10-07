const https = require('https');
const http = require('http');

const targetUrl = 'https://testsail-50034355984.development.catalystappsail.in';

console.log('Testing GET request to:', targetUrl);
console.log('='.repeat(50));

function testRequest() {
    return new Promise((resolve, reject) => {
        const url = new URL(targetUrl);
        const options = {
            hostname: url.hostname,
            port: url.port || 443,
            path: url.pathname + url.search,
            method: 'GET',
            headers: {
                'User-Agent': 'Node.js Test Client',
                'Accept': 'application/json, text/plain, */*',
                'Content-Type': 'application/json'
            },
            timeout: 10000 // 10 second timeout
        };

        const req = https.request(options, (res) => {
            let data = '';
            
            console.log(`Status: ${res.statusCode} ${res.statusMessage}`);
            console.log(`Headers:`, res.headers);
            console.log('='.repeat(50));
            
            res.on('data', (chunk) => {
                data += chunk;
            });
            
            res.on('end', () => {
                console.log('Response Body:');
                console.log(data);
                console.log('='.repeat(50));
                
                if (res.statusCode >= 200 && res.statusCode < 300) {
                    resolve({
                        success: true,
                        status: res.statusCode,
                        headers: res.headers,
                        data: data
                    });
                } else {
                    resolve({
                        success: false,
                        status: res.statusCode,
                        headers: res.headers,
                        data: data
                    });
                }
            });
        });
        
        req.on('error', (error) => {
            console.error('Request failed:', error.message);
            reject(error);
        });
        
        req.on('timeout', () => {
            console.error('Request timed out');
            req.destroy();
            reject(new Error('Request timed out'));
        });
        
        req.end();
    });
}

// Run the test
testRequest()
    .then((result) => {
        if (result.success) {
            console.log('✅ GET request successful!');
        } else {
            console.log('❌ GET request failed with status:', result.status);
        }
    })
    .catch((error) => {
        console.error('❌ Error making request:', error.message);
        
        if (error.code === 'ENOTFOUND') {
            console.log('This could mean:');
            console.log('- The domain does not exist');
            console.log('- DNS resolution failed');
            console.log('- Network connectivity issues');
        } else if (error.code === 'ECONNREFUSED') {
            console.log('This could mean:');
            console.log('- The server is not running');
            console.log('- The port is not accessible');
            console.log('- Firewall blocking the connection');
        } else if (error.code === 'CERT_HAS_EXPIRED' || error.code === 'UNABLE_TO_VERIFY_LEAF_SIGNATURE') {
            console.log('SSL/TLS certificate issues detected');
        }
    });
