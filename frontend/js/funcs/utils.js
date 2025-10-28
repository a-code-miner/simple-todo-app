const showSwal = async (title, icon, showConfirmButton, confirmButtonText, callback) => {
    Swal.fire({
        title,
        icon,
        showConfirmButton,
        confirmButtonText,
    })
          .then(result => {
            if (callback && typeof callback === 'function') callback(result)
  })
}

export {showSwal}
