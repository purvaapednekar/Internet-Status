window.addEventListener("load", checkInternet);

function checkInternet () {
    const status = document.getElementById('status-Text');
    const ip = document.getElementById('ip-address-Text');
    const network = document.getElementById('network-strength-Text');

    status.textContent = 'Checking...';

    if (navigator.onLine) {
        fetch('https://api.ipify.org?format=json')
        .then((response)=> response.json())
        .then((data)=>{
            ip.textContent = data.ip;
            status.textContent = 'Connected';
            const connection = navigator.connection;

            const networkStrength = connection ? connection.downlink + 'Mbps' : 'Unknown';

            network.textContent = networkStrength;
        })

    } else {
        status.textContent = 'Disconnected';
        ip.textContent = '-';
        network.textContent = '-'; 
    }

}