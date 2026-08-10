/* =========================================================
   CMR GENERATOR
========================================================= */

/* =========================================================
   SETTINGS
========================================================= */
const MAX_GOODS_ROWS = 8;
/* =========================================================
   SAVED CUSTOMERS
========================================================= */
const CUSTOMERS_STORAGE_KEY = "cmrCustomers";

function getCustomers() {
    try { return JSON.parse( localStorage.getItem( CUSTOMERS_STORAGE_KEY)) || [];}

    catch (error) {
        console.error( "Error loading customers:", error );
        return [];
    }

}

function saveCustomer() {
    const customerName =
        document .getElementById("customerName") ?.value .trim() || "";

    const deliveryAddress = document .getElementById("deliveryAddress") ?.value.trim() || "";


    if (!customerName) {
        alert( "Please enter Company name." );

        document .getElementById("customerName") ?.focus();
        return;
    }

    if (!deliveryAddress) {
        alert( "Please enter Delivery address." );

        document.getElementById("deliveryAddress") ?.focus();
        return;
    }

    const customers = getCustomers();

    /*
     * Check if customer already exists
     */

    const existingCustomer = customers.find( customer => customer.name.toLowerCase() === customerName.toLowerCase());


    if (existingCustomer) {
        const update = confirm( "This customer already exists. Do you want to update the address?");

        if (!update) {
            return;
        }

        existingCustomer.address = deliveryAddress;
    }

    else {
        customers.push({
            id: Date.now().toString(), name: customerName, address: deliveryAddress});
         }

    localStorage.setItem( CUSTOMERS_STORAGE_KEY, JSON.stringify( customers));
    loadCustomers();

    /*
     * Select the saved customer
     */
    const select = document.getElementById( "savedCustomers" );

    if (select) { const customer = customers.find( customer => customer.name.toLowerCase() === customerName.toLowerCase() );

        if (customer) { select.value = customer.id; }
    }
    alert( "Customer saved successfully.");

}/* =========================================================
   LOAD SAVED CUSTOMERS
========================================================= */
function loadCustomers() {
    const select = document.getElementById( "savedCustomers" );

    if (!select) {
        return;
    }

    const customers = getCustomers();

    /*
     * Keep first default option
     */
    select.innerHTML = `<option value=""> Select saved customer</option>`;

    customers.forEach(function (customer) { const option = document.createElement( "option");

            option.value = customer.id;
            option.textContent = customer.name;
            select.appendChild(option );
        }
    );
}

/* =========================================================
   SELECT CUSTOMER
========================================================= */
function selectCustomer() {
    const select = document.getElementById( "savedCustomers");

    if (!select) {
        return;
    }

    const customerId = select.value;
    if (!customerId) {
        return;
    }

    const customers = getCustomers();
    const customer = customers.find( customer => customer.id === customerId );

    if (!customer) {
        return;
    }

    const nameInput = document.getElementById( "customerName" );
    const addressInput = document.getElementById( "deliveryAddress");

    if (nameInput) {nameInput.value = customer.name;}

    if (addressInput) { addressInput.value = customer.address; }
}

/* =========================================================
   DELETE CUSTOMER
========================================================= */
function deleteCustomer() {
    const select = document.getElementById( "savedCustomers");

    if (!select) {
        return;
    }

    const customerId = select.value;

    if (!customerId) {
        alert( "Please select a customer first." );
        return;
    }

    const customers = getCustomers();
    const customer = customers.find( customer => customer.id === customerId);

    if (!customer) {
        return;
    }

    const confirmed = confirm( `Delete customer "${customer.name}"?` );

    if (!confirmed) {
        return;
    }

    const updatedCustomers = customers.filter( customer => customer.id !== customerId );

    localStorage.setItem( CUSTOMERS_STORAGE_KEY, JSON.stringify( updatedCustomers));
    loadCustomers();

    const nameInput = document.getElementById("customerName");

    const addressInput = document.getElementById( "deliveryAddress" );

    if (nameInput) { nameInput.value = ""; }

    if (addressInput) { addressInput.value = ""; }
}

/* =========================================================
   INITIALIZATION
========================================================= */

document.addEventListener( "DOMContentLoaded",
    function () { const goodsBody = document.getElementById( "goodsBody" );

        /*
         * INPUT PAGE
         */
        if (goodsBody) {
            // for (
            //     let i = 0;
            //     i < MAX_GOODS_ROWS;
            //     i++
            // ) {

            //     addGoodsRow(false);

            // }
                addGoodsRow(false);


            /*
             * Load saved customers
             */

            loadCustomers();

            /*
             * Customer selection
             */
            const customerSelect =document.getElementById( "savedCustomers" );

            if (customerSelect) {
                customerSelect.addEventListener( "change", selectCustomer );
            }
        }
    }
);

/* =========================================================
   ADD GOODS ROW
========================================================= */
function addGoodsRow( scrollToRow = true) {

    const tbody = document.getElementById( "goodsBody" );

    if (!tbody) {
        return;
    }

    const currentRows =tbody.querySelectorAll( "tr" ).length;

    if ( currentRows >= MAX_GOODS_ROWS ) {
        alert( "Maximum 8 goods rows are allowed." );
        return;
    }

    const row = document.createElement( "tr" );

    row.innerHTML = `
        <td>
            <input type="text" class="marks" value="Furniture" placeholder="Marks">
        </td>

        <td>
            <input type="text" class="quantity" inputmode="decimal" pattern="[0-9]*([.,][0-9]+)?" placeholder="0"
                oninput="this.value = this.value.replace(/[^0-9.,]/g, '')">
        </td>

        <td>
            <input type="text" class="type" value="Pallet" placeholder="Type">
        </td>

        <td>
            <input type="text" class="contents" value="Furniture" placeholder="Contents">
        </td>

        <td>
            <input type="text" class="weight" inputmode="decimal"
                pattern="[0-9]*([.,][0-9]+)?" placeholder="0"
                oninput="this.value = this.value.replace(/[^0-9.,]/g, '')">
        </td>

        <td>
            <input type="number" class="volume" min="0" step="0.001" placeholder="0">
        </td>

        <td>
            <button type="button" class="delete-row" onclick="deleteGoodsRow(this)"> Delete </button>
        </td>`;

    tbody.appendChild( row );

    if (scrollToRow) {
        row.scrollIntoView({ behavior: "smooth", block: "center" });}
}

/* =========================================================
   DELETE GOODS ROW
========================================================= */
function deleteGoodsRow( button) {

    const row = button.closest( "tr" );

    if (!row) {
        return;
    }
    row.remove();
}

/* =========================================================
   ESCAPE HTML
========================================================= */
function escapeHTML( value) {

    if ( value === null || value === undefined) {
        return "";
    }

    return String(value).replace( /&/g,"&amp;" )
        .replace( /</g, "&lt;" )
        .replace( />/g,"&gt;" )
        .replace( /"/g, "&quot;" )
        .replace( /'/g, "&#039;" );
}

/* =========================================================
   FORMAT NUMBER
========================================================= */
function formatNumber( number, decimals = 2) {

    if ( !Number.isFinite(number) ) {
        return "0";
    }

    return number.toLocaleString("en-US",
        { minimumFractionDigits: 0, maximumFractionDigits: decimals });
}

/* =========================================================
   COLLECT GOODS
========================================================= */
function collectGoods() { const goods = [];
    const rows = document.querySelectorAll( "#goodsBody tr" );

    rows.forEach( function (row) {
            const item = {
                marks: row.querySelector( ".marks")?.value.trim() || "",
                quantity: parseFloat( row.querySelector( ".quantity" )?.value) || 0,
                type: row.querySelector( ".type" )?.value.trim() || "",
                contents: row.querySelector( ".contents" )?.value.trim() || "",
                weight: parseFloat( row.querySelector( ".weight")?.value) || 0,
                volume:parseFloat( row.querySelector( ".volume" )?.value) || 0
            };

            /*
             * Save only rows
             * containing data.
             */
            if ( item.marks || item.quantity || item.type || item.contents || item.weight ||item.volume ) {
                goods.push( item );
            }
        }
    );
    return goods;
}

/* =========================================================
   GENERATE CMR
========================================================= */
function generateCMR() {
    const shipmentNo = document.getElementById( "shipmentNo" )?.value.trim() || "";
    const deliveryAddress = document.getElementById( "deliveryAddress" )?.value.trim() || "";
    const pickupAddress = document.getElementById( "pickupAddress" )?.value.trim() || "";
    const date = document.getElementById( "date" )?.value || "";
    const regNo = document.getElementById( "regNo" )?.value.trim() || "";
    const driverName = document.getElementById("driverName")?.value.trim() || "";
    const notes = document.getElementById( "notes" )?.value.trim() || "";
    // const orderNumbers =
    //     document.getElementById(
    //         "orderNumbers"
    //     )?.value.trim() || "";
    const orderNumbers = document.getElementById( "orderNumbers")?.value
        .split(/\r?\n/) .map(order => order.trim()) .filter(order => order !== "") .join(" / ") || "";
    const goods = collectGoods();

    /* =====================================================
       VALIDATION
    ====================================================== */
    if (!shipmentNo) { alert( "Please enter Shipment No." );
        document .getElementById( "shipmentNo").focus();
        return;
    }

    if (!deliveryAddress) { alert("Please enter Delivery address." );
        document .getElementById( "deliveryAddress" ) .focus();
        return;
    }

    if (!pickupAddress) { alert( "Please enter Pickup address." );
        document .getElementById( "pickupAddress" ).focus();
        return;
    }

    /* =====================================================
       SAVE DATA
    ====================================================== */
    const cmrData = {
        shipmentNo: shipmentNo,
        deliveryAddress: deliveryAddress,
        pickupAddress: pickupAddress,
        date: date,
        regNo: regNo,
        driverName: driverName,
        orderNumbers: orderNumbers,  
        notes: notes,
        goods: goods
    };

    localStorage.setItem( "cmrData", JSON.stringify( cmrData ));

    /* =====================================================
       OPEN PRINT PAGE
    ====================================================== */
    window.location.href ="print-cmr.html";}

/* =========================================================
   LOAD PRINT PAGE
========================================================= */
document.addEventListener( "DOMContentLoaded",
    function () {
        /*
         * Make sure this is
         * the print page.
         */
        if ( !document.querySelector(".cmr-page" ) ) {
            return;
        }

        const savedData = localStorage.getItem( "cmrData" );
        if (!savedData) { alert( "No CMR data found." );
            return;
        }
        let data;

        try { data = JSON.parse( savedData ); }

        catch (error) { console.error( error );
            alert( "Invalid CMR data." );
            return;
        }

        /* =================================================
           SHIPMENT
        ================================================== */
        setText( "printShipmentNo", data.shipmentNo);

        /* =================================================
           DELIVERY
        ================================================== */
        setText( "printDeliveryAddress", data.deliveryAddress );

        /* =================================================
           PICKUP
        ================================================== */
        setText( "printPickupAddress", data.pickupAddress );
        /* =================================================
            NOTES
            ================================================= */
            setText( "printNotes", data.notes );

        /* =================================================
           CONSIGNEE
           Delivery Address copied automatically
        ================================================== */
        setText( "printConsignee", data.deliveryAddress );

        /* =================================================
           DATE BESIDE CONSIGNEE
        ================================================== */
        setText( "printDate", formatDate( data.date ) );

        /* =================================================
           ORDER NUMBERS
        ================================================== */
        const orderElement = document.getElementById( "printOrderNumbers");
        if (orderElement) { orderElement.textContent = data.orderNumbers || ""; }

        /* =================================================
           GOODS
        ================================================== */
        renderGoods( data.goods || [] );

        /* =================================================
           BARCODE
        ================================================== */
        createBarcode( data.shipmentNo );
    }
);

/* =========================================================
   SET TEXT
========================================================= */
function setText( id, value) {
    const element = document.getElementById( id );
    if (!element) {
        return;
    }
    element.textContent = value || "";
}

/* =========================================================
   FORMAT DATE
========================================================= */
function formatDate( dateValue) {
    if (!dateValue) {
        return "";
    }

    const parts = dateValue.split( "-" );

    if ( parts.length !== 3 ) {
        return dateValue;
    }

    return ( `${parts[2]}-${parts[1]}-${parts[0]}` );
}

/* =========================================================
   RENDER GOODS
   EXACTLY 8 ROWS
========================================================= */
function renderGoods( goods) {
    const tbody = document.getElementById( "printGoodsBody" );

    if (!tbody) {
        return;
    }

    tbody.innerHTML = "";
    let totalQuantity = 0;
    let totalWeight = 0;
    let totalVolume = 0;

    /*
     * ALWAYS CREATE 8 ROWS
     */
    for ( let i = 0; i < MAX_GOODS_ROWS; i++ ) {
        const item =
            goods[i] || {
                marks: "",
                quantity: "",
                type: "",
                contents: "",
                weight: "",
                volume: ""
            };

        const quantity = parseFloat( item.quantity ) || 0;
        const weight = parseFloat( item.weight  ) || 0;
        const volume = parseFloat( item.volume ) || 0;
        totalQuantity += quantity;
        totalWeight += weight;
        totalVolume += volume;

        const row = document.createElement( "tr");
        row.innerHTML = `
            <td> ${escapeHTML( item.marks )} </td>
            <td> ${ item.quantity !== "" ? escapeHTML( item.quantity ) : "" }</td>
            <td> ${escapeHTML( item.type )} </td>
            <td> ${escapeHTML( item.contents )}</td>
            <td> ${ item.weight !== "" ? escapeHTML( item.weight ) : ""} </td>
            <td> ${ item.volume !== ""  ? escapeHTML( item.volume ) : ""  } </td> `;

        tbody.appendChild( row );
    }

    /* =====================================================
       TOTALS
    ====================================================== */
    setText("totalQuantity", formatNumber( totalQuantity, 0 ) );
    setText( "totalWeight", formatNumber( totalWeight, 2) + " Kg");
    setText( "totalVolume", formatNumber( totalVolume, 3 ) );
}

/* =========================================================
   CREATE BARCODE
========================================================= */
function createBarcode( shipmentNo) {
    if ( typeof JsBarcode === "undefined") { console.warn("JsBarcode library not loaded." );
        return;
    }

    const barcode = document.getElementById("shipmentBarcode");
    if (!barcode) {
        return;
    }

    if (!shipmentNo) {
        return;
    }

    try {
        JsBarcode( barcode, shipmentNo,
            { format: "CODE128",
                lineColor: "#000",
                width: 1.2,
                height: 24,
                displayValue: false,
                margin: 0 }
        );
    }

    catch (error) {
        console.error("Barcode error:", error );}
}

/* =========================================================
   CLEAR FORM
========================================================= */
function clearForm() {
    if ( !confirm( "Are you sure you want to clear all data?" )) {
        return;
    }

    localStorage.removeItem(  "cmrData" );
    const formInputs = document.querySelectorAll( "input, textarea" );

    formInputs.forEach( function (input) { input.value = ""; });

    const goodsBody = document.getElementById( "goodsBody" );

    if (goodsBody) {
        goodsBody.innerHTML = "";

        /*
         * Recreate 8 rows
         */
        for (let i = 0; i < MAX_GOODS_ROWS; i++) {
            addGoodsRow(false );
        }
    }
}