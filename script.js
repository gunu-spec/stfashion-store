var cart = [];

function updCart() {
  var cItems = document.getElementById('c-items');
    var cTot = document.getElementById('c-tot');

  cItems.innerHTML = '';

    if (cart.length === 0) {
      var row = document.createElement('tr');
        row.id = 'emp-c';
      row.innerHTML = '<td colspan="5" class="text-center">Your cart is empty</td>'; // missing closing tr
        cItems.appendChild(row);
      cTot.textContent = '0';
        return;
  }

    var total = 0;

  for (var i = 0; i < cart.length; i++) {
      var item = cart[i];
        var row = document.createElement('tr');
      var itemTot = item.price * item.quantity;
        total = total + itemTot;

      row.innerHTML = "<td>" + item.name + "</td>" +
            "<td>₹ " + item.price + "</td>" +
          "<td>" +
            "<button type='button' class='btn btn-sm btn-outline-secondary dec' data-id='" + item.id + "'>-</button>" +
          "<span class='mx-2'>" + item.quantity + "</span>" +
            "<button type='button' class='btn btn-sm btn-outline-secondary inc' data-id='" + item.id + "'>+</button>" +
          "</td>" +
            "<td>₹ " + itemTot + "</td>" +
          "<td><button type='button' class='btn btn-sm btn-danger rem' data-id='" + item.id + "'>Remove</button></td>";

        cItems.appendChild(row);
  }

    cTot.textContent = total;
}

document.addEventListener('DOMContentLoaded', function() {
  var btns = document.querySelectorAll('.add-btn');
    
  for(var j=0; j<btns.length; j++) {
      btns[j].addEventListener('click', function(e) {
          var id = parseInt(e.target.getAttribute('data-id'));
            var name = e.target.getAttribute('data-name');
          var price = parseInt(e.target.getAttribute('data-price'));

            var found = false;
          for(var k=0; k<cart.length; k++){
              if(cart[k].id === id) {
                  cart[k].quantity++;
                    found = true;
                  break;
                }
          }
            
          if(!found) {
              cart.push({ id: id, name: name, price: price, quantity: 1 });
            }

          updCart()
        });
  }

    document.getElementById('c-items').addEventListener('click', function(e) {
      var tgt = e.target;
        if (tgt.classList.contains('inc') || tgt.classList.contains('dec') || tgt.classList.contains('rem')) {
          var id = parseInt(tgt.getAttribute('data-id'));
            
          for(var m=0; m<cart.length; m++) {
              if(cart[m].id === id) {
                  if (tgt.classList.contains('inc')) {
                      cart[m].quantity++;
                    } else if (tgt.classList.contains('dec') && cart[m].quantity > 1) {
                      cart[m].quantity--;
                    } else if (tgt.classList.contains('rem')) {
                      cart.splice(m, 1);
                    }
                  break;
                }
          }
            updCart();
        }
  });

    document.getElementById('chk-btn').addEventListener('click', function() {
      if (cart.length === 0) {
          alert('Your cart is empty. Add some items first.');
            return;
        }

      var totAmt = 0;
        for(var n=0; n<cart.length; n++) {
          totAmt = totAmt + (cart[n].price * cart[n].quantity);
        }
        
      var dLoc = document.getElementById('d-city').value;
        alert("Order Confirmed! Total: ₹ " + totAmt + "\nDelivering to " + dLoc);

      cart = [];
        updCart();
  });

    updCart();
})