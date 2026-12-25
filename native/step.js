/* رحلة ستيب داخل التطبيق: زر الرجوع يعيد إلى الرحلة الرئيسية */
(()=>{const N=window.NATIVE;if(!N)return;N.App.addListener('backButton',()=>{location.href='../index.html'});document.addEventListener('click',e=>{const a=e.target.closest('a[href="../"]');if(a){e.preventDefault();location.href='../index.html'}},true)})();
