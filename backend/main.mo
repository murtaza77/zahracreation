import MixinStorage "blob-storage/Mixin";



actor {
  include MixinStorage();

  var satisfiedCustomers = 250; // Updated default value
  var totalVisitors = 650; // Seeded initial value to 650

  public func incrementVisitors() : async Nat {
    totalVisitors += 1;
    totalVisitors;
  };

  public query ({ caller }) func getVisitorsCount() : async Nat {
    totalVisitors;
  };

  public query ({ caller }) func getCustomersCount() : async Nat {
    satisfiedCustomers;
  };

  public shared ({ caller }) func setCustomersCount(count : Nat) : async () {
    satisfiedCustomers := count;
  };
};
