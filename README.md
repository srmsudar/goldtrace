GOLDTRACE Blockchain-Based Gold Traceability Application README CONTENT

1.  SOFTWARE REQUIREMENTS

The following software and tools are required to run the Goldtrace
application:

1.  Node.js and npm – For package management and running the local HTTP
    server.
2.  MetaMask – For connecting the web application to the Ethereum
    Sepolia test network and approving transactions.
3.  Remix IDE – For compiling and deploying the Solidity smart contract.
4.  Web browser – For accessing the Goldtrace web interfaces.

The Solidity smart contract is compiled and deployed using Remix IDE.
Hardhat instructions are not included because Hardhat is not used for
smart contract compilation or deployment in this workflow.

2.  INSTALL NODE.JS AND VERIFY INSTALLATION

3.  Download and install Node.js from https://nodejs.org/.

4.  Open Command Prompt (CMD).

5.  Verify the installation by executing the following commands:

    node –version npm –version

Both commands should display their respective version numbers.

3.  INSTALL AND RUN THE HTTP SERVER

The au.html and trace.html files are stored in the same local folder.
The following example uses D:as the folder path.

1.  Open Command Prompt (CMD).

2.  Navigate to the local folder containing the Goldtrace HTML files.
    For example:

    cd /d D:

3.  Install the HTTP server package (first-time setup only):

    npm install –save-dev http-server

4.  Start the HTTP server:

    npx http-server

5.  Open a web browser and enter the following URL to access the gold
    item registration interface:

    http://127.0.0.1:8080/au.html

    To access the traceability interface, enter:

    http://127.0.0.1:8080/trace.html

Note: Keep the CMD window running while using the webpages. To stop the
HTTP server, press Ctrl + C in the CMD window.

4.  COMPILE AND DEPLOY THE SMART CONTRACT USING REMIX IDE

5.  Open Remix IDE: https://remix.ethereum.org/.

6.  Create or open the Solidity file and paste the Goldtrace smart
    contract code.

7.  Select the appropriate Solidity compiler version and compile the
    smart contract.

8.  After successful compilation, open the Deploy & Run Transactions
    panel.

9.  Under the Environment menu, select Injected Provider – MetaMask.

10. Ensure that MetaMask is connected to the Sepolia test network.

11. Check that the selected account in Remix matches the account
    connected through MetaMask.

12. Click Deploy.

13. MetaMask will display a transaction confirmation request. Review the
    transaction and confirm it.

14. After successful deployment, Remix displays the deployed contract
    under Deployed Contracts.

15. Copy the deployed contract address for use in the Goldtrace web
    interface.

16. CONFIGURE THE WEB INTERFACE

17. After successful deployment, copy the smart contract address from
    Remix IDE.

18. Obtain the Contract ABI from the compiled smart contract in Remix
    IDE.

19. Open au.html in a code editor.

20. Locate the contract address and ABI configuration sections.

21. Paste the deployed contract address and corresponding Contract ABI
    into the respective locations.

22. Save the changes to au.html.

The web interface can then communicate with the deployed smart contract
through MetaMask on the Sepolia test network.

6.  GENERATE AND REGISTER A GOLD ITEM

7.  Ensure that the HTTP server is running.

8.  Open a web browser and enter:

    http://127.0.0.1:8080/au.html

9.  The gold item registration form will appear.

10. Enter the required details in the form.

11. Click the Generate & Register button.

12. MetaMask opens and displays a transaction confirmation request.

13. Review the transaction details and click Confirm in MetaMask.

14. After the transaction is successfully processed, a transaction
    confirmation message appears in the lower-right corner of the
    webpage.

15. The generated Blockchain Identifier (BCID) and corresponding QR code
    are displayed on the webpage.

16. The last six characters of the BCID are displayed in bold.

17. TRACE GOLD ITEM LINEAGE

18. Ensure that the HTTP server is running.

19. Open a web browser and enter:

    http://127.0.0.1:8080/trace.html

20. The Goldtrace traceability interface will appear.

21. Enter the complete Blockchain Identifier (BCID) of the registered
    gold item.

22. Click the button provided to retrieve the item’s lineage.

23. The application retrieves the item’s lineage information from the
    blockchain.

24. The lineage is displayed in two formats:

    -   A tree diagram showing the relationships between parent and
        child gold items.
    -   A table presenting the corresponding lineage details.

Note: Use the actual button label displayed in trace.html in this
instruction, if it is different from the wording above.

8.  OBTAIN SEPOLIA TEST ETH

To execute transactions on the Sepolia test network, the MetaMask
account must have sufficient Sepolia test ETH to pay transaction gas
fees.

Sepolia test ETH can be obtained from testnet faucet services, such as:

1.  Ghostchain Faucet: https://faucet.ghostchain.io/
2.  Sepolia PoW Faucet: https://sepolia-faucet.pk910.de/

Follow the instructions provided by the selected faucet to obtain test
ETH in the MetaMask account connected to the Sepolia test network.

Note: Sepolia test ETH is used only for testing and has no real monetary
value.
