export const sendVerificationCode = async (phoneNumber, verificationCode) => {
        
    console.log(`Simulando envío de SMS a ${phoneNumber} con el código: ${verificationCode}`);
   return true; // Simula que el SMS fue enviado correctamente
    
    /*
    CODIGO QUE FUNCIONA CON UNA LICENCIA DE TWILO :)
    
    try {
        const response = await fetch(`https://api.twilio.com/2010-04-01/Accounts/${accountSID}/Messages.json`, {
            method: 'POST',
            headers: {
                'Authorization': 'Basic ' + btoa(`${accountSID}:${authToken}`),
                'Content-Type': 'application/x-www-form-urlencoded'
            },
            body: new URLSearchParams({
                'To': '+52'+phoneNumber,
                'From': '+19787234373',
                'Body': `Tu código de verificación es: ${verificationCode}`
            })
        });
        
        if (response.ok) {
            console.log('SMS enviado correctamente');
            setShowVerificationBox(true);
        } else {
            console.error('Error al enviar SMS', result);
        }
    } catch (error) {
        console.error('Error al enviar SMS:', error);
    }*/
};