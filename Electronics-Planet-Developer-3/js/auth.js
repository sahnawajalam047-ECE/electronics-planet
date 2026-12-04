document.addEventListener('DOMContentLoaded',()=>{
 const {keys,read,write,toast,currentUser,initials}=EP;
 const users=()=>read(keys.users,[]);
 const show=(id,msg)=>{let e=document.getElementById(id);if(e){e.textContent=msg;e.style.display='block'}};
 const hide=id=>{let e=document.getElementById(id);if(e)e.style.display='none'};
 const emailValid=e=>/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(e);
 const reg=document.getElementById('register-form');
 if(reg)reg.addEventListener('submit',e=>{e.preventDefault();hide('form-error');let name=reg.elements.namedItem('name').value.trim(),email=reg.elements.namedItem('email').value.trim().toLowerCase(),phone=reg.elements.namedItem('phone').value.trim(),pass=reg.elements.namedItem('password').value,confirm=reg.elements.namedItem('confirmPassword').value;
 if(!name||!emailValid(email)||phone.length<10||pass.length<8||pass!==confirm){show('form-error','Please check all fields. Password must be at least 8 characters and both passwords must match.');return}
 let all=users();if(all.some(u=>u.email===email)){show('form-error','An account with this email already exists.');return}
 all.push({name,email,phone,address:'',password:pass});write(keys.users,all);localStorage.setItem(keys.session,email);location.href='profile.html?welcome=1';});
 const login=document.getElementById('login-form');
 if(login)login.addEventListener('submit',e=>{e.preventDefault();hide('form-error');let email=login.elements.namedItem('email').value.trim().toLowerCase(),pass=login.elements.namedItem('password').value,u=users().find(x=>x.email===email&&x.password===pass);if(!u){show('form-error','Email or password is incorrect. Please try again.');return}localStorage.setItem(keys.session,email);location.href='profile.html';});
 const forgot=document.getElementById('forgot-form');
 if(forgot)forgot.addEventListener('submit',e=>{e.preventDefault();hide('form-error');let email=forgot.elements.namedItem('email').value.trim().toLowerCase(),pass=forgot.elements.namedItem('password').value,confirm=forgot.elements.namedItem('confirmPassword').value,all=users(),u=all.find(x=>x.email===email);if(!emailValid(email)||!u||pass.length<8||pass!==confirm){show('form-error','Enter a registered email and matching password (at least 8 characters).');return}u.password=pass;write(keys.users,all);show('form-success','Demo password updated. You can now sign in.');forgot.reset();});
 const profile=document.getElementById('profile-details');
 if(profile){let u=currentUser();if(!u){location.href='login.html?next=profile';return}document.getElementById('profile-name').textContent=u.name;document.getElementById('profile-email').textContent=u.email;document.getElementById('profile-avatar').textContent=initials(u.name);document.getElementById('profile-phone').textContent=u.phone||'Not added';document.getElementById('profile-address').textContent=u.address||'Not added';}
 const edit=document.getElementById('edit-profile-form');
 if(edit){let u=currentUser();if(!u){location.href='login.html';return}['name','email','phone','address'].forEach(k=>{let field=edit.elements.namedItem(k);if(field)field.value=u[k]||''});edit.addEventListener('submit',e=>{e.preventDefault();let all=users(),name=edit.elements.namedItem('name').value.trim(),email=edit.elements.namedItem('email').value.trim().toLowerCase(),phone=edit.elements.namedItem('phone').value.trim();if(!name||!emailValid(email)||phone.length<10){show('form-error','Enter a valid name, email and phone number.');return}if(all.some(x=>x.email===email&&x.email!==u.email)){show('form-error','That email is already used by another account.');return}let old=u.email;u.name=name;u.email=email;u.phone=phone;u.address=edit.elements.namedItem('address').value.trim();write(keys.users,all);if(localStorage.getItem(keys.session)===old)localStorage.setItem(keys.session,email);location.href='profile.html?updated=1';});}
 document.querySelectorAll('[data-logout]').forEach(b=>b.addEventListener('click',()=>{localStorage.removeItem(keys.session);location.href='login.html'}));
});
