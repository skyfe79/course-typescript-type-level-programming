(module
  (import "env" "log" (func $log (param i32)))
  (func (export "add") (param $a i32) (param $b i32) (result i32)
    (local $sum i32)
    local.get $a
    local.get $b
    i32.add
    local.tee $sum
    call $log
    local.get $sum))
