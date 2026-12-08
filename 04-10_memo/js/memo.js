"use strict";
window.addEventListener(
  "DOMContentLoaded",
  function () {
    if (typeof localStorage === "undefined") {
      window.alert("このブラウザはLocal Storage機能が実装されていません");
      return;
    } else {
      viewStorage();
      saveLocalStorage();
      selectTable();
      delLocalStorage();
      allClearLocalStorage();
    }
  },
  false
);

let currentSound = null;

function playSound(type) {
  if (currentSound !== null) {
    currentSound.pause();
    currentSound.currentTime = 0;
  }

  if (type === "question") {
    currentSound = new Audio("sound/pop.mp3");
  } else if (type === "success") {
    currentSound = new Audio("sound/ding.mp3");
  } else if (type === "error") {
    currentSound = new Audio("sound/bloop.mp3");
  }

  currentSound.volume = 0.5;
  currentSound.play().catch(function (error) {
    console.log(error);
  });
}
function stopSound() {
  if (currentSound !== null) {
    currentSound.pause();
    currentSound.currentTime = 0;
  }
}
function saveLocalStorage() {
  const save = document.getElementById("save");
  save.addEventListener("click", function (e) {
    e.preventDefault();
    const key = document.getElementById("textKey").value;
    const value = document.getElementById("textMemo").value;
    if (key == "" || value == "") {
      //window.alert("Key,Memoはいずれも必要です。");
      playSound("error");
      Swal.fire({
        title: "Memo app",
        html: "Key, Memoはいずれも必須です。",
        type: "error",
        allowOutsideClick: false,
      });
      return;
    } else {
      let w_msg =
        "LocalStorageに\n [" + key + " " + value + "] を保存(save)しますか?";
      playSound("question");
      Swal.fire({
        title: "Memo app",
        html: w_msg,
        type: "question",
        showCancelButton: true,
      }).then(function (result) {
        if (result.value === true) {
          localStorage.setItem(key, value);
          viewStorage();
          let w_msg = "LocalStorageに" + key + " " + value + "を保存しました。";
          playSound("success");
          Swal.fire({
            title: "Memo app",
            html: w_msg,
            type: "success",
            allowOutsideClick: false,
          }).then(function () {
            stopSound();
          });
          //window.alert(w_msg);
          document.getElementById("textKey").value = "";
          document.getElementById("textMemo").value = "";
        }
      });
    }
  });
}

function delLocalStorage() {
  const del = document.getElementById("del");
  del.addEventListener(
    "click",
    function (e) {
      e.preventDefault();
      const chkbox1 = document.getElementsByName("chkbox1");
      const table1 = document.getElementById("table1");
      let w_cnt = 0;
      w_cnt = selectCheckBox("del");
      if (w_cnt >= 1) {
        let w_msg =
          "LocalStorageから選択されている" +
          w_cnt +
          "件を削除(delete)しますか。";
        playSound("question");
        Swal.fire({
          title: "Memo app",
          html: w_msg,
          type: "question",
          showCancelButton: true,
        }).then(function (result) {
          if (result.value) {
            for (let i = 0; i < chkbox1.length; i++) {
              if (chkbox1[i].checked) {
                localStorage.removeItem(
                  table1.rows[i + 1].cells[1].firstChild.data
                );
              }
            }
            viewStorage();
            let w_msg =
              "LocalStorageから" + w_cnt + "件を削除(delete)しました。";
            playSound("success");
            Swal.fire({
              title: "Memo app",
              html: w_msg,
              type: "success",
              allowOutsideClick: false,
            }).then(function () {
              stopSound();
            });
            //window.alert(w_msg);
            document.getElementById("textKey").value = "";
            document.getElementById("textMemo").value = "";
          }
        });
      }
    },
    false
  );
  const table1 = document.getElementById("table1");
  table1.addEventListener(
    "click",
    function (e) {
      if (e.target.classList.contains("trash") === true) {
        let index = e.target.parentNode.parentNode.rowIndex;
        const key = table1.rows[index].cells[1].firstChild.data;
        const value = table1.rows[index].cells[2].firstChild.data;
        let w_delete = "LocalStorageから\n [${key}${value}] /nを削除しますか?";
        playSound("question");
        Swal.fire({
          title: "Memo app",
          html: w_delete,
          type: "question",
          showCancelButton: true,
          confirmButtonText: "Ok",
          cancelButtonText: "cancel",
          allowOutsideClick: false,
        }).then((result) => {
          if (result.value === true) {
            localStorage.removeItem(key);
            viewStorage();
            let w_msg = "LocalStorageから\n [${key}${value}] /nを削除しました";
            playSound("success");
            Swal.fire({
              title: "Memo app",
              html: w_msg,
              type: "success",
              allowOutsideClick: false,
            }).then(function () {
              stopSound();
            });
            document.getElementById("textKey").value = "";
            document.getElementById("textMemo").value = "";
          }
        });
      }
    },
    false
  );
}
/*function deleteMemo() {
    const table1 = document.getElementById("table1");
    table1.addEventListener(
      "click",
      function (e) {
        if (e.target.classList.contains("trash") === true) {
          let index = e.target.parentNode.parentNode.rowIndex;
          const key = table1.rows[index].cells[1].firstChild.data;
          const value = table1.rows[index].cells[2].firstChild.data;
          let w_delete =
          
          playSound("question");
          Swal.fire({
            title: "Memo app",
            html: w_msg,
            type: "question",
            showCancelButton: true,
            confirmButtonText: "Ok",
            cancelButtonText: "cancel",
            allowOutsideClick: false,
          }).then(function (result) {
            if (result.value === true) {
              localStorage.removeItem(key);
              viewStorage();
              let w_msg =
                "LocalStorageから" + w_cnt + "件を削除(delete)しました。";
              playSound("success");
              Swal.fire({
                title: "Memo app",
                html: w_msg,
                type: "success",
                allowOutsideClick: false,
              });
            }
          });
        }
      },
      false
    );
  }
}*/
function allClearLocalStorage() {
  const allClear = document.getElementById("allClear");
  allClear.addEventListener("click", function (e) {
    e.preventDefault();
    let w_msg =
      "LocalStorageのデータをすべて削除(all clear)します。\n よろしいですか。";
    playSound("question");
    Swal.fire({
      title: "Memo app",
      html: w_msg,
      type: "question",
      showCancelButton: true,
    }).then(function (result) {
      if (result.value) {
        localStorage.clear();
        viewStorage();
        let w_msg = "LocalStorageのデータをすべてを削除(all clear)しました。";
        playSound("success");
        //window.alert(w_msg);
        Swal.fire({
          title: "Memo app",
          html: w_msg,
          type: "success",
          allowOutsideClick: false,
        }).then(function () {
          stopSound();
        });
      }
    });
  });
}
function selectTable() {
  const select = document.getElementById("select");
  select.addEventListener(
    "click",
    function (e) {
      e.preventDefault();
      //selectRadioBtn();
      selectCheckBox("select");
    },
    false
  );
}
function selectCheckBox(mode) {
  //let w_sel = "0";
  let w_cnt = 0;
  const chkbox1 = document.getElementsByName("chkbox1");
  const table1 = document.getElementById("table1");
  let w_textKey = "";
  let w_textMemo = "";

  for (let i = 0; i < chkbox1.length; i++) {
    if (chkbox1[i].checked) {
      if (w_cnt === 0) {
        w_textKey = table1.rows[i + 1].cells[1].firstChild.data;
        w_textMemo = table1.rows[i + 1].cells[2].firstChild.data;
      }
      w_cnt++;
    }
  }
  document.getElementById("textKey").value = w_textKey;
  document.getElementById("textMemo").value = w_textMemo;
  if (mode === "select") {
    if (w_cnt === 1) {
      return w_cnt;
    } else {
      playSound("error");
      Swal.fire({
        title: "Memo app",
        html: "1つ選択(select)してください。",
        type: "error",
        allowOutsideClick: false,
      });
    }
  }
  if (mode === "del") {
    if (w_cnt >= 1) {
      return w_cnt;
    } else {
      playSound("error");
      Swal.fire({
        title: "Memo app",
        html: "1つ以上選択(select)してください。",
        type: "error",
        allowOutsideClick: false,
      }).then(function () {
        stopSound();
      });
    }
  }
}

function selectRadioBtn() {
  let w_sel = "0";
  const radio1 = document.getElementsByName("radio1");
  const table1 = document.getElementById("table1");
  for (let i = 0; i < radio1.length; i++) {
    if (radio1[i].checked) {
      document.getElementById("textKey").value =
        table1.rows[i + 1].cells[1].firstChild.data;
      document.getElementById("textMemo").value =
        table1.rows[i + 1].cells[2].firstChild.data;
      return (w_sel = "1");
    }
  }
  alert("1つ以上選択(select)してください。");
}
function viewStorage() {
  const list = document.getElementById("list");
  while (list.rows[0]) list.deleteRow(0);
  for (let i = 0; i < localStorage.length; i++) {
    let w_key = localStorage.key(i);
    let tr = document.createElement("tr");
    let td1 = document.createElement("td");
    let td2 = document.createElement("td");
    let td3 = document.createElement("td");
    let td4 = document.createElement("td");
    list.appendChild(tr);
    tr.appendChild(td1);
    tr.appendChild(td2);
    tr.appendChild(td3);
    tr.appendChild(td4);
    td1.innerHTML = "<input name='chkbox1' type='checkbox'>";
    td2.innerHTML = w_key;
    td3.innerHTML = localStorage.getItem(w_key);
    td4.innerHTML = '<img src ="../img/trash.png" class="trash">';
  }

  $("#table1").tablesorter({
    sortList: [[1, 0]],
  });

  $("#table1").trigger("update");
}
